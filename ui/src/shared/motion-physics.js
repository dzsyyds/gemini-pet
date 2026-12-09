/**
 * Shared nape-scruff pendulum physics, lift-linked shadow, and dual-frequency
 * floating motion kernel used by both the IDE composer pet and Windows desktop pet.
 *
 * Pure JS, zero DOM dependencies, GPU-composited transform/opacity outputs only.
 */

export const NAPE_MOTION_CONFIG = Object.freeze({
  // Anchored strictly above the nape / crown of the head (never centered)
  napeOrigin: '50% 8%',
  footOrigin: '50% 100%',
  stiffness: 145,
  damping: 9.5,
  // In CSS screen coords (x right, y down), positive rotate() around a top nape pivot
  // swings the lower body to the LEFT (-x). Dragging right (vx > 0) therefore induces
  // positive angleDeg so the lower body trails naturally behind the motion.
  velocityToAngleDeg: 0.036,
  maxTiltDeg: 30,
  gravityStretchY: 1.055,
  gravityPinchX: 0.968,
  holdSwayAmpDeg: 3.6,
  holdSwayFreqHz: 1.05,
  sleepEps: 0.02,
  landingDurationMs: 360,
});

export function clamp(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

export function resolveNapeOrigin(skinMeta) {
  const anchor = skinMeta && Array.isArray(skinMeta.napeAnchor) ? skinMeta.napeAnchor : null;
  if (anchor && anchor.length >= 2 && Number.isFinite(anchor[0]) && Number.isFinite(anchor[1])) {
    const xPct = clamp(anchor[0], 20, 80);
    const yPct = clamp(anchor[1], 4, 40);
    return `${xPct}% ${yPct}%`;
  }
  return NAPE_MOTION_CONFIG.napeOrigin;
}

export function createNapePendulumSolver(overrides = {}) {
  const cfg = { ...NAPE_MOTION_CONFIG, ...overrides };
  let angleDeg = 0;
  let angularVelDeg = 0;
  let stretchBlend = 0;

  return {
    reset() {
      angleDeg = 0;
      angularVelDeg = 0;
      stretchBlend = 0;
    },

    getState() {
      return { angleDeg, angularVelDeg, stretchBlend };
    },

    /**
     * Advance the damped pendulum by dtSec.
     * @param {number} dtSec - Frame delta in seconds (clamped for stability)
     * @param {object} input
     * @param {number} [input.vxPxPerSec=0] - Horizontal drag velocity (px/s, right > 0)
     * @param {boolean} [input.holding=true] - True while lifted/grabbed
     * @param {number} [input.timeSec=0] - Monotonic clock in seconds for ambient sway
     */
    step(dtSec, { vxPxPerSec = 0, holding = true, timeSec = 0 } = {}) {
      const dt = clamp(dtSec, 0.001, 0.05);
      const rawVelTarget = clamp(
        vxPxPerSec * cfg.velocityToAngleDeg,
        -cfg.maxTiltDeg,
        cfg.maxTiltDeg
      );
      const ambientSway = holding
        ? Math.sin(timeSec * Math.PI * 2 * cfg.holdSwayFreqHz) * cfg.holdSwayAmpDeg
        : 0;
      const targetDeg = clamp(rawVelTarget + ambientSway, -cfg.maxTiltDeg, cfg.maxTiltDeg);

      // Semi-implicit Euler integration of damped harmonic oscillator
      const accelDeg = cfg.stiffness * (targetDeg - angleDeg) - cfg.damping * angularVelDeg;
      angularVelDeg += accelDeg * dt;
      angleDeg += angularVelDeg * dt;

      if (angleDeg > cfg.maxTiltDeg) {
        angleDeg = cfg.maxTiltDeg;
        if (angularVelDeg > 0) angularVelDeg *= -0.25;
      } else if (angleDeg < -cfg.maxTiltDeg) {
        angleDeg = -cfg.maxTiltDeg;
        if (angularVelDeg < 0) angularVelDeg *= -0.25;
      }

      // Smoothly ramp gravity stretch in/out
      const targetStretch = holding ? 1 : 0;
      const stretchLerp = Math.min(1, dt * 12);
      stretchBlend += (targetStretch - stretchBlend) * stretchLerp;

      const swingBoost = Math.min(0.018, (Math.abs(angleDeg) / cfg.maxTiltDeg) * 0.018);
      const scaleY = 1 + (cfg.gravityStretchY - 1 + swingBoost) * stretchBlend;
      const scaleX = 1 - (1 - cfg.gravityPinchX + swingBoost * 0.5) * stretchBlend;

      const settled =
        !holding &&
        Math.abs(angleDeg) < cfg.sleepEps &&
        Math.abs(angularVelDeg) < cfg.sleepEps &&
        stretchBlend < 0.01;

      if (settled) {
        angleDeg = 0;
        angularVelDeg = 0;
        stretchBlend = 0;
        return {
          angleDeg: 0,
          angularVelDeg: 0,
          scaleX: 1,
          scaleY: 1,
          settled: true,
        };
      }

      return {
        angleDeg,
        angularVelDeg,
        scaleX,
        scaleY,
        settled,
      };
    },
  };
}

/**
 * Compute ground shadow transform & opacity from vertical lift height (px).
 * Higher lift -> smaller, softer, more translucent shadow.
 */
export function computeShadowForLift(liftPx, maxLiftPx = 120) {
  const t = clamp((Number(liftPx) || 0) / Math.max(1, maxLiftPx), 0, 1);
  // Ease-out curve so shadow responds immediately when lifted off the ground
  const eased = 1 - Math.pow(1 - t, 1.6);
  return {
    scale: Number((1 - eased * 0.58).toFixed(3)),
    opacity: Number((0.9 - eased * 0.74).toFixed(3)),
    blurPx: Number((2 + eased * 3.5).toFixed(2)),
  };
}

/**
 * Dual-frequency non-linear floating hover trajectory & linked shadow metrics.
 */
export function computeDualFloatTransform(tSec) {
  const t = Number.isFinite(tSec) ? tSec : 0;
  const y = -(Math.sin(t * 1.85) * 4.0 + Math.sin(t * 0.77 + 0.9) * 1.8 + 3.2);
  const x = Math.sin(t * 0.92 + 0.4) * 1.8;
  const rotDeg = Math.sin(t * 1.15 - 0.3) * 1.5;
  const lift = Math.max(0, -y);
  const shadow = computeShadowForLift(lift * 4.5, 120);
  return {
    x: Number(x.toFixed(2)),
    y: Number(y.toFixed(2)),
    rotDeg: Number(rotDeg.toFixed(2)),
    shadowScale: shadow.scale,
    shadowOpacity: shadow.opacity,
  };
}

/**
 * Format CSS transform string for a nape-lifted sprite with optional translation.
 */
export function formatNapeTransform({ tx = 0, ty = 0, angleDeg = 0, scaleX = 1, scaleY = 1 }) {
  return `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${angleDeg.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
}
