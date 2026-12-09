import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  NAPE_MOTION_CONFIG,
  resolveNapeOrigin,
  createNapePendulumSolver,
  computeShadowForLift,
  computeDualFloatTransform,
  formatNapeTransform,
} from '../ui/src/shared/motion-physics.js';

describe('motion-physics shared nape-scruff kernel', () => {
  it('resolves default and custom skin napeOrigin safely above head', () => {
    assert.equal(NAPE_MOTION_CONFIG.napeOrigin, '50% 8%');
    assert.equal(resolveNapeOrigin(null), NAPE_MOTION_CONFIG.napeOrigin);
    assert.equal(resolveNapeOrigin({ napeAnchor: [48, 12] }), '48% 12%');
    // Clamps extreme out-of-range anchor values
    assert.equal(resolveNapeOrigin({ napeAnchor: [999, -5] }), '80% 4%');
  });

  it('swings lower body left (positive angleDeg) when dragging right, and vice versa', () => {
    const solver = createNapePendulumSolver({ holdSwayAmpDeg: 0 });
    let state;
    for (let i = 0; i < 10; i++) {
      state = solver.step(1 / 60, { vxPxPerSec: 800, holding: true, timeSec: i / 60 });
    }
    assert.ok(state.angleDeg > 5, `expected positive tilt for rightward drag, got ${state.angleDeg}`);
    assert.ok(state.scaleY > 1.02, `expected vertical gravity stretch, got ${state.scaleY}`);
    assert.ok(state.scaleX < 0.99, `expected subtle horizontal pinch, got ${state.scaleX}`);

    solver.reset();
    for (let i = 0; i < 10; i++) {
      state = solver.step(1 / 60, { vxPxPerSec: -800, holding: true, timeSec: i / 60 });
    }
    assert.ok(state.angleDeg < -5, `expected negative tilt for leftward drag, got ${state.angleDeg}`);
  });

  it('clamps extreme drag velocity within maxTiltDeg', () => {
    const solver = createNapePendulumSolver({ holdSwayAmpDeg: 0 });
    let state;
    for (let i = 0; i < 30; i++) {
      state = solver.step(1 / 60, { vxPxPerSec: 50000, holding: true, timeSec: i / 60 });
      assert.ok(
        Math.abs(state.angleDeg) <= NAPE_MOTION_CONFIG.maxTiltDeg + 1e-6,
        `tilt ${state.angleDeg} exceeded maxTiltDeg`
      );
    }
  });

  it('damps smoothly to settled=true after release so idle rAF can sleep', () => {
    const solver = createNapePendulumSolver({ holdSwayAmpDeg: 0 });
    for (let i = 0; i < 12; i++) {
      solver.step(1 / 60, { vxPxPerSec: 900, holding: true, timeSec: i / 60 });
    }
    let state;
    for (let i = 0; i < 180; i++) {
      state = solver.step(1 / 60, { vxPxPerSec: 0, holding: false, timeSec: i / 60 });
      if (state.settled) break;
    }
    assert.equal(state.settled, true, 'expected pendulum to settle cleanly after release');
    assert.equal(state.angleDeg, 0);
    assert.equal(state.scaleY, 1);
  });

  it('shrinks and softens ground shadow monotonically with lift height', () => {
    const ground = computeShadowForLift(0);
    const mid = computeShadowForLift(50);
    const high = computeShadowForLift(120);
    assert.ok(ground.scale > mid.scale && mid.scale > high.scale);
    assert.ok(ground.opacity > mid.opacity && mid.opacity > high.opacity);
    assert.ok(ground.blurPx < mid.blurPx && mid.blurPx < high.blurPx);
  });

  it('produces smooth non-linear dual-frequency floating trajectory and GPU transform string', () => {
    const a = computeDualFloatTransform(0);
    const b = computeDualFloatTransform(0.8);
    assert.notEqual(a.y, b.y);
    assert.ok(a.shadowScale <= 1 && a.shadowOpacity <= 0.9);
    const tf = formatNapeTransform({ tx: 10, ty: -20, angleDeg: 12.5, scaleX: 0.98, scaleY: 1.04 });
    assert.match(tf, /^translate3d\(10\.0px, -20\.0px, 0\) rotate\(12\.50deg\) scale\(0\.980, 1\.040\)$/);
  });
});
