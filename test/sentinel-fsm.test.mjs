import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fingerprintError,
  createLoopGuard,
  LOOP_STATES,
  LOOP_KINDS,
} from '../hub/sentinel/loop-guard.mjs';
import {
  createContextSense,
  createContextSenseRegistry,
  CONTEXT_STATES,
} from '../hub/sentinel/context-sense.mjs';

test('fingerprintError denoises ANSI, UUID, hex, line:col, and timestamps', () => {
  const a = fingerprintError('\x1b[31m2026-12-04T10:00:01Z Error at src/foo.js:12:4 id=550e8400-e29b-41d4-a716-446655440000 0xdeadbeef\x1b[0m');
  const b = fingerprintError('2026-12-04T11:22:33Z Error at src/foo.js:99:18 id=123e4567-e89b-12d3-a456-426614174000 0xcafebabe');
  assert.equal(a, b);
  assert.equal(a.length, 8);
});

test('LoopGuard detects SAME_ERROR, EDIT_THRASH, PING_PONG, and TOOL_RETRY', () => {
  let now = 1000;
  const lg = createLoopGuard({ nowMs: () => now, cooldownMs: 90000 });

  // 1. SAME_ERROR
  lg.recordEvent({ command: 'npm test', error: 'TypeError at a.js:10:2', now: now += 100 });
  assert.equal(lg.getSnapshot(now).state, LOOP_STATES.WATCH);
  lg.recordEvent({ command: 'npm test', error: 'TypeError at a.js:11:5', now: now += 100 });
  assert.equal(lg.getSnapshot(now).state, LOOP_STATES.SUSPECT);
  assert.equal(lg.getSnapshot(now).say, null);
  const s1 = lg.recordEvent({ command: 'npm test', error: 'TypeError at a.js:12:9', now: now += 100 });
  assert.equal(s1.state, LOOP_STATES.ALERT);
  assert.equal(s1.loopKind, LOOP_KINDS.SAME_ERROR);
  assert.ok(s1.say);

  // Cooldown / Snooze
  const snz = lg.snooze(5000, now);
  assert.equal(snz.state, LOOP_STATES.SNOOZED);
  lg.onUserPrompt();
  assert.equal(lg.getSnapshot(now).state, LOOP_STATES.IDLE);

  // 2. EDIT_THRASH
  now += 100000;
  for (let i = 0; i < 3; i++) {
    lg.recordEvent({ type: 'edit', filePath: 'src/app.js', contentHash: `h${i}`, now: now += 50 });
    lg.recordEvent({ error: 'ReferenceError: x is not defined', now: now += 50 });
  }
  const s2 = lg.getSnapshot(now);
  assert.equal(s2.state, LOOP_STATES.ALERT);
  assert.equal(s2.loopKind, LOOP_KINDS.EDIT_THRASH);

  // 3. PING_PONG
  lg.onUserPrompt();
  now += 100000;
  lg.recordEvent({ type: 'edit', filePath: 'src/b.js', contentHash: 'H1', now: now += 50 });
  lg.recordEvent({ type: 'edit', filePath: 'src/b.js', contentHash: 'H2', now: now += 50 });
  const s3 = lg.recordEvent({ type: 'edit', filePath: 'src/b.js', contentHash: 'H1', now: now += 50 });
  assert.equal(s3.state, LOOP_STATES.ALERT);
  assert.equal(s3.loopKind, LOOP_KINDS.PING_PONG);

  // 4. TOOL_RETRY
  lg.onUserPrompt();
  now += 100000;
  lg.recordEvent({ toolName: 'read_file', target: 'missing.txt', error: 'ENOENT', now: now += 50 });
  lg.recordEvent({ toolName: 'read_file', target: 'missing.txt', error: 'ENOENT', now: now += 50 });
  const s4 = lg.recordEvent({ toolName: 'read_file', target: 'missing.txt', error: 'ENOENT', now: now += 50 });
  assert.equal(s4.state, LOOP_STATES.ALERT);
  assert.equal(s4.loopKind, LOOP_KINDS.TOOL_RETRY);
});

test('LoopGuard resets on TDD green exitCode=0 and downgrades on evolving error', () => {
  let now = 5000;
  const lg = createLoopGuard({ nowMs: () => now });
  lg.recordEvent({ command: 'npm test', error: 'Error A', now: now += 10 });
  lg.recordEvent({ command: 'npm test', error: 'Error A', now: now += 10 });
  assert.equal(lg.getSnapshot(now).state, LOOP_STATES.SUSPECT);

  // Evolving error downgrades SUSPECT -> WATCH
  const ev = lg.recordEvent({ command: 'npm test', error: 'Completely Different Error B', now: now += 10 });
  assert.equal(ev.state, LOOP_STATES.WATCH);

  // Green exitCode === 0 resets to IDLE
  const green = lg.recordEvent({ command: 'npm test', exitCode: 0, now: now += 10 });
  assert.equal(green.state, LOOP_STATES.IDLE);
});

test('ContextSense tracks FRESH -> WARM -> HEAVY -> COMPACTING -> AMNESIA_WINDOW (3 turns) -> FATIGUED', () => {
  let now = 10000;
  const cs = createContextSense({ nowMs: () => now });

  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.FRESH);
  cs.recordTool({ filePath: 'a.js', outputBytes: 1024 });
  cs.recordTool({ filePath: 'b.js', outputBytes: 1024 });

  // Exact token pressure -> WARM & HEAVY
  cs.recordTurn({ contextTokens: 60000, contextWindow: 100000 });
  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.WARM);
  cs.recordTurn({ contextTokens: 82000, contextWindow: 100000 });
  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.HEAVY);

  // Compaction -> COMPACTING -> AMNESIA_WINDOW (3 turns or 10s TTL) -> normal
  cs.recordCompaction({ now, contextTokens: 20000, contextWindow: 100000, fingerprint: 'fp-1' });
  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.COMPACTING);
  // Duplicate fingerprint does not bump compactionCount
  cs.recordCompaction({ now: now + 500, contextTokens: 20000, contextWindow: 100000, fingerprint: 'fp-1' });
  assert.equal(cs.getSnapshot(now).compactionCount, 1);
  now += 3000;
  const am = cs.getSnapshot(now);
  assert.equal(am.state, CONTEXT_STATES.AMNESIA_WINDOW);
  assert.equal(am.amnesiaRemainingTurns, 3);
  assert.deepEqual(am.anchors, ['b.js', 'a.js']);

  cs.recordTurn({ contextTokens: 25000, contextWindow: 100000 });
  cs.recordTurn({ contextTokens: 30000, contextWindow: 100000 });
  cs.recordTurn({ contextTokens: 35000, contextWindow: 100000 });
  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.FRESH);

  // 3 compactions -> FATIGUED
  cs.recordCompaction({ now: now += 5000 });
  cs.recordCompaction({ now: now += 5000 });
  now += 3000;
  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.FATIGUED);
});

test('Sentinel digest remains identical across idle reads for 0-broadcast dedupe', () => {
  let now = 20000;
  const lg = createLoopGuard({ nowMs: () => now });
  const cs = createContextSense({ nowMs: () => now });
  const d1 = `${lg.getSnapshot(now).digest}|${cs.getSnapshot(now).digest}`;
  now += 500;
  const d2 = `${lg.getSnapshot(now).digest}|${cs.getSnapshot(now).digest}`;
  assert.equal(d1, d2);
});

test('ContextSenseRegistry isolates state across conversations and enforces LRU eviction', () => {
  let now = 30000;
  const reg = createContextSenseRegistry({ maxSessions: 2, nowMs: () => now });

  const convA = reg.get('conv-a');
  convA.recordTool({ filePath: 'a1.js', outputBytes: 512000 });
  convA.recordCompaction({ now: now += 5000, fingerprint: 'a-1' });
  convA.recordCompaction({ now: now += 5000, fingerprint: 'a-2' });
  convA.recordCompaction({ now: now += 5000, fingerprint: 'a-3' });
  now += 3000;
  assert.equal(convA.getSnapshot(now).state, CONTEXT_STATES.FATIGUED);
  assert.deepEqual(convA.getSnapshot(now).anchors, ['a1.js']);

  // conv-b must be completely fresh with zero leaked anchors or pressure
  const convB = reg.get('conv-b');
  const snapB = convB.getSnapshot(now);
  assert.equal(snapB.state, CONTEXT_STATES.FRESH);
  assert.equal(snapB.pressure, 0);
  assert.equal(snapB.compactionCount, 0);
  assert.deepEqual(snapB.anchors, []);

  // Touch conv-a so conv-b is LRU, then add conv-c -> evicts conv-b
  assert.equal(reg.get('conv-a').getSnapshot(now).state, CONTEXT_STATES.FATIGUED);
  reg.get('conv-c');
  assert.equal(reg.size(), 2);
  assert.equal(reg.get('conv-a').getSnapshot(now).compactionCount, 3);
});

test('ContextSense syncExactTokens overrides heuristic pressure and clears stale FATIGUED', () => {
  let now = 40000;
  const cs = createContextSense({ nowMs: () => now });

  // Build up heavy heuristic + 3 compactions
  for (let i = 0; i < 40; i++) {
    cs.recordTurn();
    cs.recordTool({ filePath: `file-${i}.js`, outputBytes: 20480 });
  }
  cs.recordCompaction({ now: now += 5000, fingerprint: 'c-1' });
  cs.recordCompaction({ now: now += 5000, fingerprint: 'c-2' });
  cs.recordCompaction({ now: now += 5000, fingerprint: 'c-3' });
  now += 3000;
  assert.equal(cs.getSnapshot(now).state, CONTEXT_STATES.FATIGUED);

  // Sync real meter reading (23%) past the 10s amnesia window -> clears FATIGUED/HEAVY back to FRESH
  now += 10000;
  const syncedLow = cs.syncExactTokens({ contextTokens: 119000, contextWindow: 512000 });
  assert.equal(syncedLow.state, CONTEXT_STATES.FRESH);
  assert.equal(syncedLow.pressure, 0.232);

  // Real reading >= 78% with >= 3 compactions -> FATIGUED
  const syncedHigh = cs.syncExactTokens({ contextTokens: 410000, contextWindow: 512000 });
  assert.equal(syncedHigh.state, CONTEXT_STATES.FATIGUED);
  assert.equal(syncedHigh.pressure, 0.801);

  // Fresh conversation synced with 0 / 512000 stays FRESH with pressure 0
  const fresh = createContextSense({ nowMs: () => now });
  fresh.recordTurn();
  fresh.recordTool({ filePath: 'x.js', outputBytes: 40960 });
  const syncedZero = fresh.syncExactTokens({ contextTokens: 0, contextWindow: 512000 });
  assert.equal(syncedZero.state, CONTEXT_STATES.FRESH);
  assert.equal(syncedZero.pressure, 0);
});
