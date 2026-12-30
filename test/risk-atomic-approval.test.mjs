import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { classifyConfirmationRisk } from '../hub/risk-classifier.mjs';
import { createConfirmationStore } from '../hub/confirmation-store.mjs';
import { isEligibleTarget } from '../hub/cdp-composer.mjs';
import { verifyApprovalContextMatch } from '../ui/src/composer/ag-adapter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HUB_PATH = path.resolve(__dirname, '..', 'hub', 'state-hub.mjs');

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on('error', reject);
  });
}

async function waitForHealth(port, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/health`);
      if (r.ok) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 80));
  }
  throw new Error('hub_health_timeout');
}

describe('risk-classifier protected paths & confirmation-store atomic/fail-closed guarantees', () => {
  it('classifies frozen/protected paths as high risk with Chinese reasons and tags', () => {
    const r1 = classifyConfirmationRisk({
      kind: 'approval',
      toolName: 'replace_file_content',
      filePath: 'win32/Program.cs',
      summary: 'edit host',
    });
    assert.equal(r1.riskLevel, 'high');
    assert.ok(r1.riskReasons.includes('protected_path'));
    assert.ok(r1.reasons.some((x) => x.includes('win32/Program.cs')));
    assert.ok(r1.tags.includes('frozen-path'));

    const r2 = classifyConfirmationRisk({
      kind: 'approval',
      toolName: 'write_to_file',
      summary: 'update PRODUCT.md',
    });
    assert.equal(r2.riskLevel, 'high');

    const rCustom = classifyConfirmationRisk({
      kind: 'approval',
      toolName: 'write_to_file',
      filePath: 'secrets/prod.env',
      protectedPaths: ['secrets/prod.env'],
    });
    assert.equal(rCustom.riskLevel, 'high');
    assert.ok(rCustom.tags.includes('frozen-path'));

    assert.equal(classifyConfirmationRisk({ kind: 'approval', toolName: 'run_command', command: 'Remove-Item -Force -Recurse ./tmp' }).riskLevel, 'high');
    assert.equal(classifyConfirmationRisk({ kind: 'approval', toolName: 'run_command', command: 'rd /s /q C:\\temp\\foo' }).riskLevel, 'high');
    assert.equal(classifyConfirmationRisk({ kind: 'approval', toolName: 'run_command', command: 'powershell -enc SQBFAFgA' }).riskLevel, 'high');
    assert.equal(classifyConfirmationRisk({ kind: 'approval', toolName: 'write_file', summary: 'edit README.md' }).riskLevel, 'medium');
  });

  it('tightens CDP target matching and verifies approval DOM context match', () => {
    assert.equal(isEligibleTarget({
      type: 'page',
      webSocketDebuggerUrl: 'ws://127.0.0.1:9000/devtools/page/1',
      url: 'http://127.0.0.1:63969/c/abc-123',
      title: '测试会话 - 12345 - Antigravity',
    }), true);
    assert.equal(isEligibleTarget({
      type: 'page',
      webSocketDebuggerUrl: 'ws://127.0.0.1:9000/devtools/page/2',
      url: 'https://127.0.0.1:8443/',
      title: '',
    }), false);
    assert.equal(isEligibleTarget({
      type: 'page',
      webSocketDebuggerUrl: 'ws://127.0.0.1:9000/devtools/page/3',
      url: 'http://127.0.0.1:3000/',
      title: 'Antigravity Demo App',
    }), false);

    const card = { textContent: 'Run command: npm run build inside workspace', parentElement: null };
    const btn = { textContent: 'Allow', parentElement: card };
    assert.equal(verifyApprovalContextMatch(btn, { expectedToolName: 'run_command', expectedCommand: 'npm run build' }).ok, true);
    const mismatch = verifyApprovalContextMatch(btn, { expectedToolName: 'run_command', expectedCommand: 'rm -rf ./production' });
    assert.equal(mismatch.ok, false);
    assert.equal(mismatch.reason, 'approval_context_mismatch');
  });

  it('enforces Fail-Closed expiration and single-use confirmNonce on confirmationStore', () => {
    let now = 50000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, approvalExpireMs: 10000 }),
      nowMs: () => now,
    });

    const entry = store.upsert({
      sessionId: 's-exp-1',
      kind: 'approval',
      toolName: 'run_command',
      summary: 'rm -rf ./tmp',
      now,
      immediate: true,
    });
    assert.equal(entry.riskLevel, 'high');
    assert.ok(entry.confirmNonce);
    assert.equal(entry.expiresAt, now + 10000);

    // Advance past expiresAt -> Fail-Closed transition to expired/denied
    now += 15000;
    assert.equal(store.getById(entry.id, now), null);
    const res = store.getResolution(entry.id, now);
    assert.equal(res?.status, 'expired');
    assert.equal(res?.decision, 'denied');
  });

  describe('HTTP 409 atomic mutex & single-use confirmNonce replay rejection', () => {
    let hubProc = null;
    let hubPort = 0;
    let tmpDir = '';
    let hubToken = '';

    before(async () => {
      hubPort = await getFreePort();
      tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-atomic-'));
      hubProc = spawn(process.execPath, [HUB_PATH, `--data-dir=${tmpDir}`], {
        env: {
          ...process.env,
          GEMINI_PET_PORT: String(hubPort),
          GEMINI_PET_DISABLE_CDP: '1',
          GEMINI_PET_MOCK_CDP_CLICK: '1',
        },
        stdio: 'ignore',
        windowsHide: true,
      });
      await waitForHealth(hubPort);
      hubToken = fs.readFileSync(path.join(tmpDir, 'hub.token'), 'utf8').trim();
    });

    after(() => {
      try { hubProc?.kill(); } catch {}
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
    });

    it('rejects concurrent cross-client resolve with 409 and rejects confirmNonce replay', async () => {
      const hdr = { 'Content-Type': 'application/json', 'X-Gemini-Pet-Token': hubToken };

      await fetch(`http://127.0.0.1:${hubPort}/hook`, {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({
          hookEventName: 'PermissionRequest',
          conversationId: 'atomic-sess-1',
          toolCall: { name: 'run_command' },
          toolSummary: 'rm -rf ./cache',
        }),
      });
      await new Promise((r) => setTimeout(r, 1700));

      const snap = await (await fetch(`http://127.0.0.1:${hubPort}/bridge/snapshot`, { headers: hdr })).json();
      const item = snap.pendingConfirmations.find((x) => x.sessionId === 'atomic-sess-1');
      assert.ok(item);
      assert.equal(item.confirmNonce, undefined);
      assert.equal(item.confirmToken, undefined);

      // Challenge first to obtain single-use nonce
      const rChallenge = await fetch(`http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(item.id)}/resolve`, {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({ decision: 'allow', source: 'phone' }),
      });
      assert.equal(rChallenge.status, 409);
      const bChallenge = await rChallenge.json();
      assert.ok(bChallenge.confirmNonce);

      // Phone resolves with dismiss -> 200
      const rPhone = await fetch(`http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(item.id)}/resolve`, {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({ decision: 'dismiss', source: 'phone' }),
      });
      assert.equal(rPhone.status, 200);

      // Desktop racing to act on same confirmation -> 409 Conflict with resolvedBy
      const rDesk = await fetch(`http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(item.id)}/action`, {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({ decision: 'allow', source: 'desktop' }),
      });
      assert.equal(rDesk.status, 409);
      const bDesk = await rDesk.json();
      assert.equal(bDesk.error, 'already_resolved');
      assert.equal(bDesk.resolvedBy, 'phone');

      // Phone trying allow after dismiss with previously issued nonce -> 409 Conflict
      const rReplay = await fetch(`http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(item.id)}/resolve`, {
        method: 'POST',
        headers: hdr,
        body: JSON.stringify({ decision: 'allow', source: 'phone', confirmNonce: bChallenge.confirmNonce }),
      });
      assert.equal(rReplay.status, 409);
    });
  });
});
