import test from 'node:test';
import assert from 'node:assert/strict';
import { createMountSentinel, SENTINEL_STATES } from '../ui/src/composer/mount-sentinel.js';

test('MountSentinel mounts idempotently and recovers on DOM detach', () => {
  let anchor = { id: 'anchor-1' };
  let connected = true;
  let mountCalls = 0;

  const sentinel = createMountSentinel({
    findAnchor: () => anchor,
    isConnected: () => connected,
    mountToAnchor: () => {
      mountCalls += 1;
      connected = true;
      return true;
    },
  });

  assert.equal(sentinel.probe('init'), true);
  assert.equal(sentinel.getSnapshot().state, SENTINEL_STATES.MOUNTED);
  assert.equal(sentinel.getSnapshot().remountCount, 0);

  // Idempotent when already mounted & connected
  assert.equal(sentinel.probe('repeat'), true);
  assert.equal(mountCalls, 1);

  // Detach from DOM -> RECOVERING -> MOUNTED increments remountCount
  connected = false;
  assert.equal(sentinel.probe('dom_mutation'), true);
  assert.equal(sentinel.getSnapshot().state, SENTINEL_STATES.MOUNTED);
  assert.equal(sentinel.getSnapshot().remountCount, 1);
  assert.equal(mountCalls, 2);

  sentinel.destroy();
});

test('MountSentinel backs off exponentially and enters DEGRADED at threshold', () => {
  let now = 1000;
  const sentinel = createMountSentinel({
    findAnchor: () => null,
    isConnected: () => false,
    mountToAnchor: () => false,
    baseBackoffMs: 300,
    maxBackoffMs: 1000,
    degradeThreshold: 5,
    nowMs: () => now,
  });

  // Fail 1..4 -> DETACHED with capped backoff
  for (let i = 1; i <= 4; i++) {
    now += 10000;
    assert.equal(sentinel.probe('manual'), false);
    const snap = sentinel.getSnapshot();
    assert.equal(snap.state, SENTINEL_STATES.DETACHED);
    assert.equal(snap.failCount, i);
    const expectedBackoff = Math.min(1000, 300 * Math.pow(2, i - 1));
    assert.equal(snap.nextRetryAt, now + expectedBackoff);
  }

  // Fail 5 -> DEGRADED
  now += 10000;
  assert.equal(sentinel.probe('manual'), false);
  assert.equal(sentinel.getSnapshot().state, SENTINEL_STATES.DEGRADED);
  assert.equal(sentinel.getSnapshot().failCount, 5);

  // Regular 'probe' stays degraded without hammering findAnchor
  assert.equal(sentinel.probe('probe'), false);
  assert.equal(sentinel.getSnapshot().state, SENTINEL_STATES.DEGRADED);

  sentinel.destroy();
});

test('MountSentinel debounces rapid scheduleProbe bursts and cleans timers on destroy', async () => {
  let findCalls = 0;
  const sentinel = createMountSentinel({
    findAnchor: () => {
      findCalls += 1;
      return { id: 'a' };
    },
    isConnected: () => true,
    mountToAnchor: () => true,
    debounceMs: 35,
  });

  for (let i = 0; i < 20; i++) {
    sentinel.scheduleProbe('dom_mutation');
  }
  await new Promise((r) => setTimeout(r, 70));
  assert.equal(findCalls, 1);

  sentinel.reset();
  sentinel.scheduleProbe('dom_mutation');
  sentinel.destroy();
  await new Promise((r) => setTimeout(r, 60));
  assert.equal(findCalls, 1);
});
