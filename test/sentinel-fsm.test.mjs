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
