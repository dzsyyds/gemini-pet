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

  it('ignores daemon and schedule tasks in getLiveStatus and extracts nested slashCommand info', async () => {
    const daemonConv = 'aaaaaaaa-1111-2222-3333-444444444444';
    const schedConv = 'bbbbbbbb-1111-2222-3333-444444444444';
    const realBgConv = 'cccccccc-1111-2222-3333-444444444444';
    const nestedCompactInfo = { name: 'compact', type: 'SLASH_COMMAND_TYPE_SYSTEM', icon: 'collapse_all' };
    const sentBodies = [];

    const client = createLsClient({
      stateFile: path.join(makeTempDir('gp-ls-bg-'), 'none.json'),
      postLsJson: async ({ endpoint, body }) => {
        if (endpoint.includes('GetAllCascadeTrajectories')) {
          return {
            status: 200,
            text: JSON.stringify({
              trajectorySummaries: {
                [daemonConv]: { summary: 'daemon', status: 'CASCADE_RUN_STATUS_IDLE' },
                [schedConv]: { summary: 'sched', status: 'CASCADE_RUN_STATUS_IDLE' },
                [realBgConv]: { summary: 'build', status: 'CASCADE_RUN_STATUS_IDLE' },
              },
            }),
          };
        }
        if (endpoint.includes('ListBackgroundTasks')) {
          return {
            status: 200,
            text: JSON.stringify({
              tasks: [
                { conversationId: daemonConv, task: { toolName: 'run_command', isDaemon: true } },
                { conversationId: schedConv, task: { toolName: 'schedule', isDaemon: false } },
                { conversationId: realBgConv, task: { toolName: 'run_command', isDaemon: false, status: 'RUNNING' } },
              ],
            }),
          };
        }
        if (endpoint.includes('GetSlashCommands')) {
          return {
            status: 200,
            text: JSON.stringify({
              commands: [
                { info: { name: 'goal', type: 'SLASH_COMMAND_TYPE_SYSTEM' }, title: 'goal' },
                { info: nestedCompactInfo, title: 'compact', description: 'Compact the conversation now' },
              ],
            }),
          };
        }
        if (endpoint.includes('SendUserCascadeMessage')) {
          sentBodies.push(body);
          return { status: 200, text: '{}' };
        }
        return { status: 200, text: '{}' };
      },
    });
    assert.equal(client.setCreds({ lsAddress: '127.0.0.1:51234', csrfToken: 'tok123' }), true);

    assert.equal((await client.getLiveStatus(daemonConv)).hasBgTask, false);
    assert.equal((await client.getLiveStatus(schedConv)).hasBgTask, false);
    assert.equal((await client.getLiveStatus(realBgConv)).hasBgTask, true);

    const comp = await client.triggerCompact(daemonConv);
    assert.equal(comp.ok, true);
    assert.equal(sentBodies.length, 1);
    assert.deepEqual(sentBodies[0].items[0].item.slashCommand.info, nestedCompactInfo);
  });

  it('separates isWaiting and waitingIds from RUNNING and IDLE in getLiveStatus', async () => {
    const idleConv = '11111111-1111-2222-3333-444444444444';
    const runningConv = '22222222-1111-2222-3333-444444444444';
    const waitingConv = '33333333-1111-2222-3333-444444444444';

    const client = createLsClient({
      stateFile: path.join(makeTempDir('gp-ls-wait-'), 'none.json'),
      postLsJson: async ({ endpoint }) => {
        if (endpoint.includes('GetAllCascadeTrajectories')) {
          return {
            status: 200,
            text: JSON.stringify({
              trajectorySummaries: {
                [idleConv]: { summary: 'idle task', status: 'CASCADE_RUN_STATUS_IDLE' },
                [runningConv]: { summary: 'running task', status: 'CASCADE_RUN_STATUS_RUNNING' },
                [waitingConv]: { summary: 'waiting task', status: 'CASCADE_RUN_STATUS_WAITING_FOR_USER' },
              },
            }),
          };
        }
        return { status: 200, text: '{}' };
      },
    });
    assert.equal(client.setCreds({ lsAddress: '127.0.0.1:51235', csrfToken: 'tok456' }), true);

    const idleStatus = await client.getLiveStatus(idleConv);
    assert.equal(idleStatus.isRunning, false);
    assert.equal(idleStatus.isWaiting, false);
    assert.deepEqual(idleStatus.waitingIds, [waitingConv]);
    assert.equal(idleStatus.statuses.get(idleConv), 'CASCADE_RUN_STATUS_IDLE');

    const runStatus = await client.getLiveStatus(runningConv);
    assert.equal(runStatus.isRunning, true);
    assert.equal(runStatus.isWaiting, false);
    assert.deepEqual(runStatus.waitingIds, [waitingConv]);
    assert.equal(runStatus.statuses.get(runningConv), 'CASCADE_RUN_STATUS_RUNNING');

    const waitStatus = await client.getLiveStatus(waitingConv);
    assert.equal(waitStatus.isRunning, true);
    assert.equal(waitStatus.isWaiting, true);
    assert.deepEqual(waitStatus.waitingIds, [waitingConv]);
    assert.equal(waitStatus.statuses.get(waitingConv), 'CASCADE_RUN_STATUS_WAITING_FOR_USER');
  });

  it('lists auto-compact candidates, dedupes in-flight calls, and applies 15s failure backoff', async () => {
    const tmp = makeTempDir('gp-meter-retry-');
    const convEnabled = 'dddddddd-1111-2222-3333-444444444444';
    const convDisabled = 'eeeeeeee-1111-2222-3333-444444444444';
    const logDir = path.join(tmp, 'brain', convEnabled, '.system_generated', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    fs.writeFileSync(path.join(logDir, 'transcript.jsonl'), [
      JSON.stringify({ stepIndex: 1, type: 'USER_INPUT', status: 'DONE', content: 'hi' }),
      JSON.stringify({ stepIndex: 2, type: 'PLANNER_RESPONSE', status: 'DONE', content: 'ok', usage: { inputTokens: 120000, cacheReadTokens: 100000, outputTokens: 500 } }),
    ].join('\n') + '\n', 'utf8');

    let nowMs = 1_000_000;
    let callCount = 0;
    let releaseFirst = null;
    const errors = [];
    let shouldFail = true;

    const mockLs = {
      isConnected: () => true,
      getLiveStatus: async () => ({ known: true, isRunning: false, hasBgTask: false }),
      triggerCompact: () => {
        callCount += 1;
        if (callCount === 1) {
          return new Promise((resolve) => {
            releaseFirst = () => resolve({ ok: false, error: 'temp rpc failure' });
          });
        }
        return Promise.resolve(shouldFail ? { ok: false, error: 'still failing' } : { ok: true });
      },
      triggerUndoCompact: async () => ({ ok: true }),
    };

    const meter = createContextMeter({
      appDataDir: tmp,
      storePath: path.join(tmp, 'meter.json'),
      legacySettingsPath: path.join(tmp, 'none.json'),
      lsClient: mockLs,
      onAutoCompactError: (ev) => errors.push(ev),
      now: () => nowMs,
    });

    meter.updateChatConfig(convEnabled, { autoCompactEnabled: true, autoCompactThreshold: 150000 });
    meter.updateChatConfig(convDisabled, { autoCompactEnabled: false, autoCompactThreshold: 150000 });
    assert.deepEqual(meter.getAutoCompactCandidates(), [convEnabled]);

    // Concurrent calls should dedupe while first RPC is in flight
    const p1 = meter.maybeAutoCompact(convEnabled);
    await new Promise((r) => setImmediate(r));
    const p2 = meter.maybeAutoCompact(convEnabled);
    assert.equal(await p2, false);
    assert.equal(callCount, 1);

    releaseFirst();
    assert.equal(await p1, false);
    assert.equal(errors.length, 1);
    assert.equal(errors[0].error, 'temp rpc failure');

    // Within 15s failure backoff -> suppressed
    nowMs += 10000;
    assert.equal(await meter.maybeAutoCompact(convEnabled), false);
    assert.equal(callCount, 1);

    // After 15s failure backoff (still < 45s) -> retries and succeeds
    nowMs += 6000;
    shouldFail = false;
    assert.equal(await meter.maybeAutoCompact(convEnabled), true);
    assert.equal(callCount, 2);

    // Within 45s success cooldown -> suppressed
    nowMs += 20000;
    assert.equal(await meter.maybeAutoCompact(convEnabled), false);
    assert.equal(callCount, 2);
  });

  it('supports global default auto-compact policy with per-chat opt-out override', async () => {
    const tmp = makeTempDir('gp-meter-default-');
    const inheritedConv = '11111111-aaaa-bbbb-cccc-111111111111';
    const optedOutConv = '22222222-aaaa-bbbb-cccc-222222222222';
    const explicitOnConv = '33333333-aaaa-bbbb-cccc-333333333333';

    const meter = createContextMeter({
      appDataDir: tmp,
      storePath: path.join(tmp, 'meter.json'),
      legacySettingsPath: path.join(tmp, 'none.json'),
    });

    const defRes = meter.updateDefaultConfig({ autoCompactEnabled: true, autoCompactThreshold: 180000 });
    assert.equal(defRes.ok, true);
    assert.deepEqual(meter.getDefaultConfig(), { autoCompactEnabled: true, autoCompactThreshold: 180000 });

    const inheritedCfg = meter.getChatConfig(inheritedConv);
    assert.equal(inheritedCfg.autoCompactEnabled, true);
    assert.equal(inheritedCfg.autoCompactThreshold, 180000);
    assert.equal(inheritedCfg.isOverride, false);

    meter.updateChatConfig(optedOutConv, { autoCompactEnabled: false, autoCompactThreshold: 250000 });
    meter.updateChatConfig(explicitOnConv, { autoCompactEnabled: true, autoCompactThreshold: 120000 });

    const optedOutCfg = meter.getChatConfig(optedOutConv);
    assert.equal(optedOutCfg.autoCompactEnabled, false);
    assert.equal(optedOutCfg.isOverride, true);

    const candidates = meter.getAutoCompactCandidates([inheritedConv, optedOutConv, explicitOnConv]);
    assert.ok(candidates.includes(explicitOnConv));
    assert.ok(candidates.includes(inheritedConv));
    assert.ok(!candidates.includes(optedOutConv));
  });

  it('tracks model name, cache hit %, TTFT/TPS, compaction history, and auto-compact error clearing', async () => {
    const tmp = makeTempDir('gp-meter-v2-');
    const convId = '44444444-aaaa-bbbb-cccc-444444444444';
    const logDir = path.join(tmp, 'brain', convId, '.system_generated', 'logs');
    fs.mkdirSync(logDir, { recursive: true });
    const tp = path.join(logDir, 'transcript.jsonl');
    fs.writeFileSync(tp, [
      JSON.stringify({
        stepIndex: 1,
        type: 'USER_INPUT',
        status: 'DONE',
        created_at: '2026-12-24T10:00:00Z',
        content: '<USER_REQUEST>analyze codebase</USER_REQUEST>',
      }),
      JSON.stringify({
        stepIndex: 2,
        type: 'PLANNER_RESPONSE',
        status: 'DONE',
        created_at: '2026-12-24T10:00:05Z',
        model: 'gemini-4-neon-high',
        input_tokens: 40000,
        cache_read_tokens: 160000,
        output_tokens: 500,
      }),
      JSON.stringify({
        stepIndex: 3,
        type: 'CHECKPOINT',
        status: 'DONE',
        created_at: '2026-12-24T10:00:10Z',
        output_tokens: 24000,
      }),
      JSON.stringify({
        stepIndex: 4,
        type: 'USER_INPUT',
        status: 'DONE',
        created_at: '2026-12-24T10:01:00Z',
        content: '<USER_REQUEST>continue</USER_REQUEST>',
      }),
      JSON.stringify({
        stepIndex: 5,
        type: 'PLANNER_RESPONSE',
        status: 'DONE',
        created_at: '2026-12-24T10:01:04Z',
        model: 'gemini-4-neon-high',
        input_tokens: 50000,
        cache_read_tokens: 150000,
        output_tokens: 400,
      }),
    ].join('\n') + '\n', 'utf8');

    let nowMs = 2_000_000;
    let shouldFail = true;
    const mockLs = {
      isConnected: () => true,
      getLiveStatus: async () => ({ known: true, isRunning: false, hasBgTask: false }),
      triggerCompact: async () => (shouldFail ? { ok: false, error: 'rpc timeout' } : { ok: true }),
      triggerUndoCompact: async () => ({ ok: true }),
    };

    const meter = createContextMeter({
      appDataDir: tmp,
      storePath: path.join(tmp, 'meter.json'),
      legacySettingsPath: path.join(tmp, 'none.json'),
      lsClient: mockLs,
      now: () => nowMs,
    });
    meter.updateChatConfig(convId, { autoCompactEnabled: true, autoCompactThreshold: 150000 });

    const ctx = await meter.getContext(convId);
    assert.equal(ctx.modelName, 'gemini-4-neon-high');
    assert.equal(ctx.cacheHitPct, 75);
    assert.equal(ctx.lastTurnTtftMs, 4000);
    assert.equal(ctx.lastTurnTps, 100);
    assert.equal(ctx.compactions.length, 1);
    assert.equal(ctx.compactions[0].beforeTokens, 200000);
    assert.equal(ctx.compactions[0].afterTokens, 24000);
    assert.equal(ctx.compactions[0].savedTokens, 176000);
    assert.equal(ctx.totalSavedTokens, 176000);

    // Failed auto-compact surfaces error
    assert.equal(await meter.maybeAutoCompact(convId), false);
    const errCtx = await meter.getContext(convId);
    assert.ok(errCtx.lastAutoCompactError);
    assert.equal(errCtx.lastAutoCompactError.error, 'rpc timeout');

    // After backoff, successful retry clears error
    nowMs += 20000;
    shouldFail = false;
    assert.equal(await meter.maybeAutoCompact(convId), true);
    const clearedCtx = await meter.getContext(convId);
    assert.equal(clearedCtx.lastAutoCompactError, null);
  });
});
