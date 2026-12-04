/**
 * Deterministic mock scenario replay for v0.7.0 verification and UI demos.
 * Zero LLM calls, zero timers.
 */

export const DEMO_SCENARIOS = [
  'demo:loop-alert',
  'demo:context-amnesia',
  'demo:away-debrief',
];

export function runMockScenario(scenarioId, { loopGuard, contextSense, afkHandover, nowMs = Date.now() } = {}) {
  const now = Number(nowMs) || Date.now();
  if (scenarioId === 'demo:loop-alert' && loopGuard) {
    loopGuard.reset();
    for (let i = 0; i < 3; i++) {
      loopGuard.recordEvent({
        toolName: 'run_command',
        target: 'npm test',
        command: 'npm test',
        error: 'AssertionError: expected 200 to equal 409 at line 42',
        now: now + i * 1000,
      });
    }
    return { ok: true, scenario: scenarioId, loop: loopGuard.getSnapshot(now + 3000) };
  }

  if (scenarioId === 'demo:context-amnesia' && contextSense) {
    contextSense.resetSession();
    contextSense.recordTool({ filePath: 'hub/state-hub.mjs', outputBytes: 4096 });
    contextSense.recordTool({ filePath: 'ui/src/desktop.js', outputBytes: 4096 });
    contextSense.recordCompaction({ now: now - 3000 });
    return { ok: true, scenario: scenarioId, context: contextSense.getSnapshot(now) };
  }

  if (scenarioId === 'demo:away-debrief' && afkHandover) {
    afkHandover.ackDebrief();
    afkHandover.setPresence({ away: true, pendingConfirmations: [], now });
    afkHandover.recordEvent('task_done', '完成核心模块重构', now + 1000);
    afkHandover.recordEvent('test_pass', 'npm test 全量通过', now + 2000);
    afkHandover.recordEvent('compaction', '自动压缩上下文', now + 3000);
    afkHandover.setPresence({ away: false, pendingConfirmations: [], now: now + 4000 });
    return { ok: true, scenario: scenarioId, duty: afkHandover.getSnapshot() };
  }

  return { ok: false, error: 'unknown_scenario', available: DEMO_SCENARIOS };
}
