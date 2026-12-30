import { describe, it, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyApprovalContextMatch } from '../ui/src/composer/ag-adapter.js';
import {
  HUB_TOKEN_CANDIDATES,
  collectHubTokens,
  postCredsToHub,
  createLsClient,
  savePersistedLsCreds,
} from '../hub/ls-bridge.mjs';
import { createContextMeter } from '../hub/context-meter.mjs';
import { buildAmbientPrompt } from '../hub/ambient-brain.mjs';
import { buildQuickChips } from '../ui/src/composer/chat-popover.js';
import { buildConfirmationStructSig } from '../ui/src/shared/approval-card.js';
import { parseTranscriptIncremental } from '../hub/transcript-parser.mjs';
import { matchTargetForConfirmation } from '../hub/confirmation-store.mjs';
import { sendWebhookMessage } from '../hub/webhook.mjs';
import { validateWebhookUrlInput } from '../ui/src/composer/settings-panel.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const tempDirs = [];

after(() => {
  for (const d of tempDirs) {
    try { fs.rmSync(d, { recursive: true, force: true }); } catch {}
  }
});

describe('logic audit regressions (P0 + P1 + P2)', () => {
  it('#1 desktop.js removes undeclared ambientExpireTimer and fixes #7 desktop label/timer', () => {
    const src = fs.readFileSync(path.join(PLUGIN_ROOT, 'ui', 'src', 'desktop.js'), 'utf8');
    assert.ok(!src.includes('ambientExpireTimer'), 'ambientExpireTimer must not appear in desktop.js');
    assert.ok(src.includes("? '等待审批'"), 'topApproval label should show 等待审批');
    assert.ok(src.includes("cardEl?.querySelector('.conf-time')"), 'partial render should update .conf-time in place');
  });

  it('#2a ag-adapter skips anchor mismatch for ls_waiting tool approvals', () => {
    const fakeBtn = {
      textContent: 'Allow',
      parentElement: {
        textContent: 'Run command npm test in workspace?',
        parentElement: null,
      },
    };
    const res = verifyApprovalContextMatch(fakeBtn, {
      expectedToolName: 'ls_waiting',
      expectedSummary: '重构登录页面接口联调',
      expectedCommand: '',
    });
    assert.equal(res.ok, true);
    assert.equal(res.skipped, true);
  });

  it('#3 ls-bridge includes plugin_data hub.token, retries next token on 401, and reloads stale creds', async () => {
    assert.ok(
      HUB_TOKEN_CANDIDATES.some((p) => p.replace(/\\/g, '/').endsWith('/plugin_data/gemini-pet/hub.token')),
      'HUB_TOKEN_CANDIDATES must include plugin_data/gemini-pet/hub.token',
    );

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-ls-bridge-'));
    tempDirs.push(dir);
    const badTokFile = path.join(dir, 'bad.token');
    const goodTokFile = path.join(dir, 'good.token');
    fs.writeFileSync(badTokFile, 'wrong-token\n', 'utf8');
    fs.writeFileSync(goodTokFile, 'right-token\n', 'utf8');

    const tokens = collectHubTokens([badTokFile, badTokFile, goodTokFile]);
    assert.deepEqual(tokens, ['wrong-token', 'right-token']);

    const seenTokens = [];
    const srv = http.createServer((req, res) => {
      const tok = req.headers['x-gemini-pet-token'];
      seenTokens.push(tok);
      if (tok === 'right-token') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } else {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end('{"ok":false}');
      }
    });
    await new Promise((r) => srv.listen(0, '127.0.0.1', r));
    const port = srv.address().port;
    try {
      const ok = await postCredsToHub(
        { hostPort: '127.0.0.1:50000', csrf: 'csrf-1', conversationId: '' },
        { candidates: [badTokFile, goodTokFile], port },
      );
      assert.equal(ok, true);
      assert.deepEqual(seenTokens, ['wrong-token', 'right-token']);
    } finally {
      await new Promise((r) => srv.close(r));
    }

    const stateFile = path.join(dir, 'ls-state.json');
    savePersistedLsCreds({ lsAddress: '127.0.0.1:41001', csrfToken: 'old-csrf', pid: process.pid }, stateFile);
    const calls = [];
    const client = createLsClient({
      stateFile,
      postLsJson: async ({ hostPort, csrf }) => {
        calls.push(`${hostPort}:${csrf}`);
        if (csrf === 'old-csrf') {
          savePersistedLsCreds({ lsAddress: '127.0.0.1:41002', csrfToken: 'new-csrf', pid: process.pid }, stateFile);
          return { status: 401, text: 'unauthorized' };
        }
        return { status: 200, text: JSON.stringify({ groups: [] }) };
      },
    });
    const q = await client.getQuota({ force: true });
    assert.deepEqual(calls, ['127.0.0.1:41001:old-csrf', '127.0.0.1:41002:new-csrf']);
    assert.equal(q.available, false);
  });

  it('#5 context-meter per-line byte offset preserves undo-compact cutoff after new bytes are appended', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-meter-cutoff-'));
    tempDirs.push(dir);
    const convId = '11111111-1111-4111-8111-111111111111';
    const logDir = path.join(dir, 'brain', convId, '.system_generated', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    const tp = path.join(logDir, 'transcript.jsonl');

    const line0 = JSON.stringify({
      type: 'PLANNER_RESPONSE',
      step_index: 0,
      input_tokens: 10000,
      cache_read_tokens: 5000,
      output_tokens: 1000,
      model: 'gemini-test',
    }) + '\n';
    const line1 = JSON.stringify({
      type: 'CHECKPOINT',
      step_index: 1,
      input_tokens: 2000,
      cache_read_tokens: 0,
      output_tokens: 200,
    }) + '\n';
    fs.writeFileSync(tp, line0 + line1, 'utf8');

    const meter = createContextMeter({
      appDataDir: dir,
      storePath: path.join(dir, 'meter.json'),
      legacySettingsPath: path.join(dir, 'no-legacy.json'),
      lsClient: {
        isConnected: () => true,
        triggerUndoCompact: async () => ({ ok: true }),
      },
    });

    const beforeUndo = await meter.getContext(convId, { includeLive: false });
    assert.equal(beforeUndo.tokens, 200);
    const undoRes = await meter.undoCompact(convId);
    assert.equal(undoRes.ok, true);

    // Append a new user/planner line past cutoff.bytesLen, then create a fresh meter (fresh scan from offset 0)
    const line2 = JSON.stringify({
      type: 'PLANNER_RESPONSE',
      step_index: 3,
      input_tokens: 11000,
      cache_read_tokens: 5000,
      output_tokens: 1200,
      model: 'gemini-test',
    }) + '\n';
    const line2New = JSON.stringify({
      type: 'USER_INPUT',
      step_index: 2,
      content: 'continue',
    }) + '\n';
    fs.appendFileSync(tp, line2New + line2, 'utf8');

    const meterReloaded = createContextMeter({
      appDataDir: dir,
      storePath: path.join(dir, 'meter.json'),
      legacySettingsPath: path.join(dir, 'no-legacy.json'),
      lsClient: { isConnected: () => false },
    });
    const afterReload = await meterReloaded.getContext(convId, { includeLive: false });
    assert.equal(afterReload.tokens, 16000, 'undone CHECKPOINT inside cutoff must remain skipped and new line2 (11000+5000) applied after rescan from offset 0');
  });

  it('#6a ambient-brain reads settings.customPrompt', () => {
    const prompt = buildAmbientPrompt({
      event: 'user_poke',
      payload: { kind: 'poke' },
      settings: { tonePreset: 'catgirl', customPrompt: '说话偶尔带喵爪语气词' },
    });
    assert.ok(prompt.system.includes('说话偶尔带喵爪语气词'));
  });

  it('#6b chat-popover buildQuickChips reads sentinel.loop.state and sentinel.context.state', () => {
    const loopChips = buildQuickChips({ sentinel: { loop: { state: 'ALERT' } } });
    assert.equal(loopChips[0].label, '瞅瞅报错');

    const heavyChips = buildQuickChips({ sentinel: { context: { state: 'HEAVY' } } });
    assert.equal(heavyChips[0].label, '上下文偏重');
  });

  it('#7a buildConfirmationStructSig ignores elapsedSec but reacts to summary/riskLevel changes', () => {
    const base = [{ id: 'c1', kind: 'approval', summary: 'npm test', riskLevel: 'low', canQuickAction: true, elapsedSec: 1 }];
    const ticked = [{ ...base[0], elapsedSec: 42 }];
    const changed = [{ ...base[0], summary: 'rm -rf dist', riskLevel: 'high' }];
    assert.equal(buildConfirmationStructSig(base), buildConfirmationStructSig(ticked));
    assert.notEqual(buildConfirmationStructSig(base), buildConfirmationStructSig(changed));
  });

  it('#8 & #12 transcript-parser resets offset on truncation and deduplicates tool counts with hooks', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-tp-reg-'));
    tempDirs.push(dir);
    const tp = path.join(dir, 'transcript.jsonl');
    const first = JSON.stringify({
      type: 'PLANNER_RESPONSE',
      tool_calls: [{ name: 'read_file', args: { Path: 'a.js' } }],
    }) + '\n';
    fs.writeFileSync(tp, first, 'utf8');

    const conv = {
      id: 'c1',
      parentId: null,
      role: 'Gemini 娘',
      status: 'idle',
      actionText: '',
      lastWorkSummary: '',
      praiseLine: '',
      lastPrompt: '',
      transcriptPath: tp,
      transcriptOffset: 99999, // simulate truncated file smaller than previous offset
      pendingSubagentMeta: [],
      completedByParent: false,
      turnToolCount: 1, // simulate hook already counted 1 tool call
      turnHookToolCount: 1,
      turnTranscriptToolCount: 0,
      turnInputTokens: 0,
      turnCacheReadTokens: 0,
      turnOutputTokens: 0,
      turnLlmCalls: 0,
      pendingToolName: '',
      pendingToolSince: 0,
      active: true,
      updatedAt: 0,
      lastActivityAt: 0,
    };
    const stats = { toolCalls: 1, subagentsSpawned: 0 };
    const conversations = new Map([[conv.id, conv]]);
    const changed = parseTranscriptIncremental(conv, {
      conversations,
      stats,
      settings: {},
      getOrCreateConv: (id) => conversations.get(id),
      formatSwarmPraise: () => '',
      saveStats: () => {},
      nowMs: () => Date.now(),
    });
    assert.equal(changed, true);
    assert.equal(conv.turnToolCount, 1, 'should not double-count tool call already counted by PostToolUse hook');
    assert.equal(stats.toolCalls, 1, 'global stats.toolCalls must not double-count');
  });

  it('#9 matchTargetForConfirmation prefers exact conversationId over title substring', () => {
    const targets = [
      { targetId: 'T1', title: 'app.js - my-project - Antigravity', activeConversationId: 'conv-a', sidebarConversationIds: [] },
      { targetId: 'T2', title: 'other.js - my-project - Antigravity', activeConversationId: 'conv-b', sidebarConversationIds: ['conv-c'] },
    ];
    assert.equal(
      matchTargetForConfirmation({ sessionId: 'conv-b', projectName: 'my-project', targetId: 'T1' }, targets)?.targetId,
      'T2',
    );
    assert.equal(
      matchTargetForConfirmation({ sessionId: 'conv-c', projectName: 'my-project' }, targets)?.targetId,
      'T2',
    );
  });

  it('#11 webhook skips local DNS lookup when proxied, and settings validator rejects private/local URLs', async () => {
    const whSrc = fs.readFileSync(path.join(PLUGIN_ROOT, 'hub', 'webhook.mjs'), 'utf8');
    assert.ok(
      whSrc.includes('!net.isIP(hostBare) && !usingProxy'),
      'sendWebhookMessage must skip local DNS lookup when routing via HTTP proxy',
    );
    const rebindBlocked = await sendWebhookMessage(
      'https://rebind.example.com/hook',
      { title: 't', body: 'b' },
      {
        lookupImpl: async () => [{ address: '127.0.0.1', family: 4 }],
        fetchImpl: async () => ({ ok: true, status: 200 }),
      },
    );
    assert.equal(rebindBlocked.ok, false);

    assert.equal(validateWebhookUrlInput('https://hooks.example.com/ok').ok, true);
    assert.equal(validateWebhookUrlInput('').ok, true);
    assert.equal(validateWebhookUrlInput('http://127.0.0.1:8080/hook').ok, false);
    assert.equal(validateWebhookUrlInput('http://localhost/hook').ok, false);
    assert.equal(validateWebhookUrlInput('http://192.168.1.1/hook').ok, false);
    assert.equal(validateWebhookUrlInput('https://user:pass@hooks.example.com/hook').ok, false);
  });
});
