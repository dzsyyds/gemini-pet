import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ACTIVITY_RANGES,
  getNextAmbientDelayMs,
  canTriggerAmbient,
  AMBIENT_POOLS,
  pickAmbientLineAndPose,
} from '../ui/src/companion.js';

describe('companion scheduler, gates & dual deduplication', () => {
  it('computes bounded intervals for quiet, normal, and lively tiers', () => {
    for (const [tier, [minMs, maxMs]] of Object.entries(ACTIVITY_RANGES)) {
      const low = getNextAmbientDelayMs(tier, () => 0);
      const mid = getNextAmbientDelayMs(tier, () => 0.5);
      const high = getNextAmbientDelayMs(tier, () => 0.99999);
      assert.equal(low, minMs);
      assert.ok(mid >= minMs && mid <= maxMs);
      assert.ok(high >= minMs && high <= maxMs);
    }
    assert.equal(getNextAmbientDelayMs('unknown_tier', () => 0), ACTIVITY_RANGES.normal[0]);
  });

  it('blocks ambient chatter when any of the disturbance gates is active', () => {
    const clean = {
      isDragging: false,
      isDropping: false,
      isSleeping: false,
      isChatOpen: false,
      isWaitingReply: false,
      isApprovalActive: false,
      isAgentBusy: false,
      isContextMenuOpen: false,
      isHiddenByBlacklist: false,
      isSettingsOpen: false,
    };
    assert.equal(canTriggerAmbient(clean), true);

    for (const key of Object.keys(clean)) {
      assert.equal(canTriggerAmbient({ ...clean, [key]: true }), false, `gate ${key} should block`);
    }
  });

  it('avoids consecutive repeats of both text and pose across 60 draws', () => {
    const pool = AMBIENT_POOLS.catgirl;
    let state = { lastLine: '', lastPose: '' };
    for (let i = 0; i < 60; i++) {
      const picked = pickAmbientLineAndPose(pool, state);
      if (i > 0) {
        assert.notEqual(picked.text, state.lastLine, `repeated text on iter ${i}`);
        assert.notEqual(picked.pose, state.lastPose, `repeated pose on iter ${i}`);
      }
      state = { lastLine: picked.text, lastPose: picked.pose };
    }
  });

  it('degrades gracefully on tiny 1-item or shared-pose pools without throwing', () => {
    const single = [{ pose: 'loaf', text: '仅有一句' }];
    const p1 = pickAmbientLineAndPose(single, { lastLine: '仅有一句', lastPose: 'loaf' });
    assert.deepEqual(p1, single[0]);

    const samePose = [
      { pose: 'loaf', text: 'A' },
      { pose: 'loaf', text: 'B' },
    ];
    const p2 = pickAmbientLineAndPose(samePose, { lastLine: 'A', lastPose: 'loaf' });
    assert.equal(p2.text, 'B');
  });
});
