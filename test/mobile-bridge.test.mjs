import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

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

describe('mobile bridge API, remote approval resolve & SSE sync', () => {
  let hubProc = null;
  let hubPort = 0;
  let tmpDir = '';
  let hubToken = '';

  before(async () => {
    hubPort = await getFreePort();
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-bridge-'));
    hubProc = spawn(process.execPath, [HUB_PATH, `--data-dir=${tmpDir}`], {
      env: {
        ...process.env,
        GEMINI_PET_PORT: String(hubPort),
        GEMINI_PET_DISABLE_CDP: '1',
        GEMINI_PET_MOCK_CDP_CLICK: '1',
        GEMINI_API_KEY: '',
        GOOGLE_API_KEY: '',
      },
      stdio: 'ignore',
    });
    await waitForHealth(hubPort);
    hubToken = fs.readFileSync(path.join(tmpDir, 'hub.token'), 'utf8').trim();
  });

  after(() => {
    if (hubProc) { try { hubProc.kill(); } catch {} }
    if (tmpDir) { try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {} }
  });

  it('rejects unauthenticated or evil-Origin requests on bridge & resolve endpoints', async () => {
    const unauthSnap = await fetch(`http://127.0.0.1:${hubPort}/bridge/snapshot`);
    assert.equal(unauthSnap.status, 401);

    const unauthEvents = await fetch(`http://127.0.0.1:${hubPort}/bridge/events`);
    assert.equal(unauthEvents.status, 401);

    const unauthResolve = await fetch(`http://127.0.0.1:${hubPort}/confirmations/any/resolve`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ decision: 'allow', source: 'phone' }),
    });
    assert.equal(unauthResolve.status, 401);

    const evilOrigin = await fetch(`http://127.0.0.1:${hubPort}/bridge/snapshot`, {
      headers: {
        origin: 'https://evil.example',
        'x-gemini-pet-token': hubToken,
      },
    });
    assert.equal(evilOrigin.status, 403);

    const badDecision = await fetch(`http://127.0.0.1:${hubPort}/confirmations/any/resolve`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ decision: 'explode', source: 'phone' }),
    });
    assert.equal(badDecision.status, 400);

    const notFound = await fetch(`http://127.0.0.1:${hubPort}/confirmations/nonexistent-id/resolve`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ decision: 'allow', source: 'phone' }),
    });
    assert.equal(notFound.status, 404);
  });

  it('streams typed SSE events, syncs userAway presence, resolves confirmation idempotently & triggers pet celebration', async () => {
    // 1. Open /bridge/events SSE connection via ?token=
    const sseAc = new AbortController();
    const sseResp = await fetch(`http://127.0.0.1:${hubPort}/bridge/events?token=${encodeURIComponent(hubToken)}`, {
      signal: sseAc.signal,
    });
    assert.equal(sseResp.status, 200);
    assert.ok(sseResp.headers.get('content-type')?.includes('text/event-stream'));

    const receivedEvents = [];
    const reader = sseResp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseBuf = '';
    const pump = (async () => {
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          sseBuf += decoder.decode(value, { stream: true });
          let sep;
          while ((sep = sseBuf.indexOf('\n\n')) !== -1) {
            const block = sseBuf.slice(0, sep);
            sseBuf = sseBuf.slice(sep + 2);
            const evLine = block.split('\n').find((l) => l.startsWith('event:'));
            const dataLine = block.split('\n').find((l) => l.startsWith('data:'));
            if (evLine && dataLine) {
              receivedEvents.push({
                event: evLine.slice(6).trim(),
                data: JSON.parse(dataLine.slice(5).trim()),
              });
            }
          }
        }
      } catch {}
    })();

    // Wait briefly for initial snapshot frame
    await new Promise((r) => setTimeout(r, 120));
    assert.ok(receivedEvents.some((e) => e.event === 'snapshot'));

    // 2. Report userAway = true via POST /presence
    const presRes = await fetch(`http://127.0.0.1:${hubPort}/presence`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ away: true, idleSec: 210 }),
    });
    assert.equal(presRes.status, 200);

    // 3. Inject a pending confirmation via /hook (background session with WaitingForApproval)
    await fetch(`http://127.0.0.1:${hubPort}/hook`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({
        hookEventName: 'WaitingForApproval',
        conversationId: 'phone-conv-1',
        workspacePaths: ['C:\\work\\alpha-app'],
        toolCall: { name: 'run_command', args: { CommandLine: 'npm run deploy' } },
      }),
    });

    // Wait 1.7s for immediate approval debounce
    await new Promise((r) => setTimeout(r, 1700));

    const snap = await (await fetch(`http://127.0.0.1:${hubPort}/bridge/snapshot`, {
      headers: { 'x-gemini-pet-token': hubToken },
    })).json();
    assert.equal(snap.ok, true);
    assert.equal(snap.userAway, true);
    assert.equal(snap.idleSec, 210);
    assert.ok(snap.pendingConfirmations.length >= 1, 'pending approval should surface in bridge snapshot');
    const confId = snap.pendingConfirmations[0].id;

    // 4. Resolve via POST /confirmations/:id/resolve (dismiss succeeds immediately and sets 60s idempotency)
    const resolve1 = await fetch(`http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(confId)}/resolve`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ decision: 'dismiss', source: 'phone' }),
    });
    assert.equal(resolve1.status, 200);
    const r1Json = await resolve1.json();
    assert.equal(r1Json.ok, true);
    assert.equal(r1Json.acted, true);
    assert.equal(r1Json.decision, 'dismiss');

    // 5. Repeat same resolve -> idempotent alreadyResolved: true (no 404 on phone double-tap!)
    const resolve2 = await fetch(`http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(confId)}/resolve`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ decision: 'dismiss', source: 'phone' }),
    });
    assert.equal(resolve2.status, 200);
    const r2Json = await resolve2.json();
    assert.equal(r2Json.ok, true);
    assert.equal(r2Json.alreadyResolved, true);

    await new Promise((r) => setTimeout(r, 120));
    assert.ok(receivedEvents.some((e) => e.event === 'user_away' && e.data.userAway === true));
    assert.ok(receivedEvents.some((e) => e.event === 'confirmation_updated'));
    assert.ok(receivedEvents.some((e) => e.event === 'remote_resolved' && e.data.id === confId));

    sseAc.abort();
    await pump;
  });
});
