import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  isLoopbackAuthority,
  normalizeLsCreds,
  parseQuotaSummary,
  createLsClient,
} from '../hub/ls-bridge.mjs';
import { createContextMeter } from '../hub/context-meter.mjs';
import { createChatNotesStore } from '../hub/chat-notes.mjs';
import { createChatSearcher } from '../hub/chat-search.mjs';

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

describe('integrated context meter, headless LS bridge, notes, and search', () => {
  it('enforces headless sidecar config with has_web_ui=false (zero separate side panel tab)', () => {
    const sidecarPath = path.join(process.cwd(), 'sidecars', 'ls-bridge', 'sidecar.json');
    const cfg = JSON.parse(fs.readFileSync(sidecarPath, 'utf8'));
    assert.equal(cfg.has_web_ui, false);
    assert.equal(cfg.ui_config, undefined);
    assert.equal(cfg.restart_policy, 'always');
  });

  it('validates loopback-only LS credentials and parses Gemini/Other 5h & weekly quota rings', async () => {
    assert.equal(isLoopbackAuthority('127.0.0.1:54321'), true);
    assert.equal(isLoopbackAuthority('localhost:9000'), true);
    assert.equal(isLoopbackAuthority('192.168.1.5:54321'), false);
    assert.equal(normalizeLsCreds({ lsAddress: 'https://127.0.0.1:443', csrfToken: 'abc' }), null);
    assert.equal(normalizeLsCreds({ lsAddress: '127.0.0.1:5000', csrfToken: 'bad\r\n' }), null);

    const parsed = parseQuotaSummary({
      response: {
        groups: [
          {
            displayName: 'Gemini Models',
            buckets: [
              { displayName: '5h Limit', window: '5h', remainingFraction: 0.72, resetTime: '2026-12-09T16:00:00Z' },
              { displayName: 'Weekly Limit', window: '7d', remainingFraction: 0.91, resetTime: '2026-12-15T00:00:00Z' },
            ],
          },
          {
            displayName: 'Claude / GPT',
            buckets: [
              { displayName: '5h', window: '5h', remainingFraction: 0.004, resetTime: '2026-12-09T15:00:00Z' },
              { displayName: 'Weekly', window: 'week', remainingFraction: 0.55, resetTime: '2026-12-15T00:00:00Z' },
            ],
          },
        ],
      },
    });
    assert.equal(parsed.available, true);
    assert.equal(parsed.gemini.fiveHour.pct, 72);
    assert.equal(parsed.gemini.weekly.pct, 91);
    assert.equal(parsed.other.fiveHour.pct, 1); // >0% clamps up to 1%
    assert.equal(parsed.other.weekly.pct, 55);

    const calls = [];
    const client = createLsClient({
      stateFile: path.join(makeTempDir('gp-ls-'), 'none.json'),
      postLsJson: async ({ endpoint, body }) => {
        calls.push({ endpoint, body });
        if (endpoint.includes('RetrieveUserQuotaSummary')) {
          return { status: 200, text: JSON.stringify({ groups: [{ displayName: 'Gemini', buckets: [{ displayName: '5h', remainingFraction: 0.8 }] }] }) };
        }
        if (endpoint.includes('GetSlashCommands')) {
          return { status: 200, text: JSON.stringify({ commands: [{ name: 'compact', id: 'cmd_compact' }] }) };
        }
        return { status: 200, text: '{}' };
      },
    });
    assert.equal(client.setCreds({ lsAddress: '127.0.0.1:51234', csrfToken: 'tok123' }), true);
    const q = await client.getQuota({ force: true });
    assert.equal(q.available, true);
    assert.equal(q.gemini.fiveHour.pct, 80);

    const comp = await client.triggerCompact('11111111-2222-3333-4444-555555555555');
    assert.equal(comp.ok, true);
    assert.ok(calls.some((c) => c.endpoint.includes('SendUserCascadeMessage')));

    const undo = await client.triggerUndoCompact('11111111-2222-3333-4444-555555555555', 7);
    assert.equal(undo.ok, true);
    assert.ok(calls.some((c) => c.endpoint.includes('RevertToCascadeStep')));
  });

  it('migrates legacy Antimetro settings, computes 5-part breakdown, and triggers auto-compact only on turn end', async () => {
    const tmp = makeTempDir('gp-meter-');
    const convId = '1fe4407e-1608-4174-ac56-e5b46586e728';
    const legacyPath = path.join(tmp, 'legacy-settings.json');
    fs.writeFileSync(legacyPath, JSON.stringify({
      chats: { [convId]: { auto_compact_enabled: true, auto_compact_threshold: 140000 } },
      cutoffs: {},
    }), 'utf8');

    const logDir = path.join(tmp, 'brain', convId, '.system_generated', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    const tp = path.join(logDir, 'transcript.jsonl');
    const lines = [
      JSON.stringify({ stepIndex: 1, type: 'USER_INPUT', status: 'DONE', content: '<USER_REQUEST>hello world</USER_REQUEST>' }),
      JSON.stringify({ stepIndex: 2, type: 'PLANNER_RESPONSE', status: 'DONE', model: 'gemini-2.5-pro', content: 'Hi!', usage: { inputTokens: 80000, cacheReadTokens: 70000, outputTokens: 1200 } }),
    ];
    fs.writeFileSync(tp, lines.join('\n') + '\n', 'utf8');

    let compactTriggered = 0;
    const mockLs = {
      isConnected: () => true,
      getLiveStatus: async () => ({ known: false, isRunning: false, hasBgTask: false }),
      triggerCompact: async () => { compactTriggered += 1; return { ok: true }; },
      triggerUndoCompact: async () => ({ ok: true }),
    };

    const meter = createContextMeter({
      appDataDir: tmp,
      storePath: path.join(tmp, 'meter.json'),
      legacySettingsPath: legacyPath,
      lsClient: mockLs,
    });

    assert.equal(meter.getMigratedChatCount(), 1);
    const ctx = await meter.getContext(convId);
    assert.equal(ctx.tokens, 150000);
    assert.equal(ctx.autoCompactEnabled, true);
    assert.equal(ctx.autoCompactThreshold, 140000);
    assert.equal(ctx.activeQuotaGroup, 'gemini');
    assert.equal(ctx.breakdown.system + ctx.breakdown.summary + ctx.breakdown.tools + ctx.breakdown.replies + ctx.breakdown.user, 150000);

    // Threshold 140K <= 150K & turn finished -> triggers auto-compact once
    assert.equal(await meter.maybeAutoCompact(convId), true);
    assert.equal(compactTriggered, 1);
    // Cooldown prevents duplicate firing
    assert.equal(await meter.maybeAutoCompact(convId), false);
    assert.equal(compactTriggered, 1);

    // Checkpoint enables 1-click undo
    fs.appendFileSync(tp, JSON.stringify({ stepIndex: 3, type: 'CHECKPOINT', status: 'DONE', usage: { outputTokens: 22000 } }) + '\n', 'utf8');
    const afterCp = await meter.getContext(convId);
    assert.equal(afterCp.tokens, 22000);
    assert.equal(afterCp.canUndo, true);
    assert.equal(afterCp.undoStepIndex, 2);
  });

  it('migrates legacy notes and searches across transcripts (with beforeCompact flag) and notes', async () => {
    const tmp = makeTempDir('gp-notes-search-');
    const convId = 'bd7d29bb-a70f-49b5-aa3d-1115e6394de1';
    const legacyNotesDir = path.join(tmp, 'legacy-notes');
    fs.mkdirSync(legacyNotesDir, { recursive: true });
    fs.writeFileSync(path.join(legacyNotesDir, `${convId}.json`), JSON.stringify({
      cards: [{ id: 'c1', text: 'Remember lunar shader fix', pinned: true, updated_at: 1000 }],
    }), 'utf8');

    const notesStore = createChatNotesStore({
      notesDir: path.join(tmp, 'notes'),
      legacyNotesDir,
    });
    const got = notesStore.getNotes(convId);
    assert.equal(got.ok, true);
    assert.equal(got.cards.length, 1);
    assert.equal(got.cards[0].pinned, true);

    const logDir = path.join(tmp, 'brain', convId, '.system_generated', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    fs.writeFileSync(path.join(logDir, 'transcript.jsonl'), [
      JSON.stringify({ stepIndex: 1, type: 'USER_INPUT', content: '<USER_REQUEST>debug lunar shader pipeline</USER_REQUEST>' }),
      JSON.stringify({ stepIndex: 2, type: 'CHECKPOINT', content: 'summary' }),
      JSON.stringify({ stepIndex: 3, type: 'PLANNER_RESPONSE', content: 'after compact reply' }),
    ].join('\n') + '\n', 'utf8');

    const searcher = createChatSearcher({ appDataDir: tmp, notesStore });
    const res = await searcher.search({ query: 'lunar shader', scope: 'all', conversationId: convId });
    assert.equal(res.ok, true);
    assert.ok(res.results.some((r) => r.source === 'note' && r.snippet.includes('lunar shader')));
    assert.ok(res.results.some((r) => r.source === 'chat' && r.beforeCompact === true));
  });
});
