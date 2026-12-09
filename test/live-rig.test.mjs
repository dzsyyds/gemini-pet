import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  LIVE_RIG_CORE_FILES,
  hasLiveRigSprites,
  mapStatusToLiveRigPreset,
  getNextBlinkDelayMs,
  getNextEarTwitchDelayMs,
  renderLiveRigHtml,
} from '../ui/src/shared/live-rig.js';

describe('live-rig shared Style-A layered renderer', () => {
  it('detects complete core rig layers and falls back safely when any layer is missing', () => {
    const completeSet = new Set(LIVE_RIG_CORE_FILES);
    assert.equal(hasLiveRigSprites((f) => completeSet.has(f)), true);
    completeSet.delete('live-bangs.webp');
    assert.equal(hasLiveRigSprites((f) => completeSet.has(f)), false);
  });

  it('routes daily states to layered Rig and keeps loaf/dragging/peeking on single-sprite Option B', () => {
    assert.equal(mapStatusToLiveRigPreset('idle').useSingleFallback, false);
    assert.equal(mapStatusToLiveRigPreset('thinking').expr, 'thinking');
    assert.equal(mapStatusToLiveRigPreset('writing').expr, 'thinking');
    assert.equal(mapStatusToLiveRigPreset('happy').tailMode, 'wag');
    assert.equal(mapStatusToLiveRigPreset('waiting_approval').expr, 'surprised');
    assert.equal(mapStatusToLiveRigPreset('sleeping').expr, 'sleeping');
    assert.equal(mapStatusToLiveRigPreset('dizzy').earMode, 'airplane');

    // Option B dedicated silhouettes
    assert.equal(mapStatusToLiveRigPreset('loaf').useSingleFallback, true);
    assert.equal(mapStatusToLiveRigPreset('idle', { dragging: true }).useSingleFallback, true);
    assert.equal(mapStatusToLiveRigPreset('idle', { peeking: true }).useSingleFallback, true);
  });

  it('keeps blink and ear-twitch intervals within natural ergonomic ranges', () => {
    assert.equal(getNextBlinkDelayMs(() => 0), 3500);
    assert.equal(getNextBlinkDelayMs(() => 1), 5500);
    assert.equal(getNextEarTwitchDelayMs(() => 0), 4800);
    assert.equal(getNextEarTwitchDelayMs(() => 1), 9000);
  });

  it('renders painter-order layers with bangs strictly above expressions for non-idle faces', () => {
    const resolve = (f) => `/sprites/${f}`;
    const idleHtml = renderLiveRigHtml(mapStatusToLiveRigPreset('idle'), resolve);
    assert.match(idleHtml, /live-body\.webp/);
    assert.doesNotMatch(idleHtml, /live-expr-/);

    const happyHtml = renderLiveRigHtml(mapStatusToLiveRigPreset('happy'), resolve);
    const bodyIdx = happyHtml.indexOf('live-body-blank.webp');
    const exprIdx = happyHtml.indexOf('live-expr-happy.webp');
    const bangsIdx = happyHtml.indexOf('live-bangs.webp');
    assert.ok(bodyIdx > 0 && exprIdx > bodyIdx && bangsIdx > exprIdx, 'expected painter order: body -> expr -> bangs');
  });
});
