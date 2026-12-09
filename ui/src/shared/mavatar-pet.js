/**
 * Thin official `mesh-avatar` WebGL2 adapter for Gemini Pet (IDE Composer + Electron Desktop).
 * Zero custom mesh deformation algorithms: delegates 100% of mesh/hair/cloth/arms/eye rendering to
 * `shinshin86/mesh-avatar-studio`'s official `loadMeshAvatar` runtime (`manual: true`).
 *
 * Strictly zero `halfLidded` ("dead-fish" eye) calls. Only uses 3 verified cute eye states:
 *   - `open`   (`eyeOpen = 1.0`, neutral): bright sparkly hetero-eyes
 *   - `closed` (`eyeOpen = 0.0`, neutral): soft curved lashes from sleeping.webp
 *   - `smile`  (`eyeOpen = 0.0, eyeSmile = 1.0`, smile): curved `^ ^` lashes from happy.webp
 *
 * Dual `.mavatar` rigs per skin (1:1 head-width aligned <= 1%):
 *   - `<skin>.mavatar`:           idle / working / thinking / happy / stretch / sulk / sleeping
 *   - `<skin>-grab-nape.mavatar`: unified `grab_nape` (> < airplane-ears, dangling legs/skirt/tail/arms)
 */

import { loadMeshAvatar } from '../vendor/mesh-avatar.js';

export const MAVATAR_SKINS = Object.freeze(['default', 'sakura', 'cyber', 'moonlight']);

const SPRITE_TO_MAVATAR_MODE = Object.freeze({
  'grab-nape-squint.webp': 'grab_nape',
  'grab-nape.webp': 'grab_nape',
  'idle.webp': 'idle',
  'idle-2.webp': 'idle',
  'idle-3.webp': 'idle',
  'hum.webp': 'idle',
  'thinking.webp': 'thinking',
  'asking.webp': 'thinking',
  'writing.webp': 'working',
  'typing-bongo.webp': 'working',
  'reading.webp': 'working',
  'running.webp': 'working',
  'searching.webp': 'working',
  'delegating.webp': 'working',
  'listening.webp': 'working',
  'compact.webp': 'working',
  'happy.webp': 'happy',
  'pat.webp': 'happy',
  'puffed.webp': 'happy',
  'coaxed.webp': 'happy',
  'forgiven.webp': 'happy',
  'proud.webp': 'happy',
  'surprised.webp': 'happy',
  'stretch.webp': 'stretch',
  'sulk.webp': 'sulk',
  'tired.webp': 'sulk',
  'sleeping.webp': 'sleeping',
});

const STATUS_TO_MAVATAR_MODE = Object.freeze({
  idle: 'idle',
  bored: 'idle',
  thinking: 'thinking',
  planning: 'thinking',
  writing: 'working',
  coding: 'working',
  working: 'working',
  reading: 'working',
  terminal: 'working',
  searching: 'working',
  browser: 'working',
  delegating: 'working',
  listening: 'working',
  happy: 'happy',
  pat: 'happy',
  puffed: 'happy',
  coaxed: 'happy',
  forgiven: 'happy',
  proud: 'happy',
  praising: 'happy',
  surprised: 'happy',
  stretch: 'stretch',
  sulk: 'sulk',
  tired: 'sulk',
  sleeping: 'sleeping',
  grab_nape: 'grab_nape',
});

export const MAVATAR_MODE_EXPRESSIONS = Object.freeze({
  idle: 'open',
  working: 'open',
  thinking: 'open',
  happy: 'smile',
  stretch: 'closed_then_open',
  sulk: 'open',
  sleeping: 'closed',
  grab_nape: 'squint_baked',
});

/**
 * Determine whether a pet state should render via live `.mavatar` mode
 * or yield cleanly to a dedicated full-body prop HD sprite (`null`).
 */
export function resolveMavatarMode(status, {
  isDragging = false,
  headpat = false,
  isPeeking = false,
  isTyping = false,
  isWalking = false,
  hasOverrideSprite = false,
  overrideSprite = '',
} = {}) {
  if (isPeeking || isWalking) return null;
  if (isDragging) return 'grab_nape';
  if (headpat) return 'happy';
  if (isTyping) return 'working';
  if (hasOverrideSprite && overrideSprite) {
    const clean = String(overrideSprite).toLowerCase();
    return Object.prototype.hasOwnProperty.call(SPRITE_TO_MAVATAR_MODE, clean)
      ? SPRITE_TO_MAVATAR_MODE[clean]
      : null;
  }
  const st = String(status || 'idle').toLowerCase();
  return Object.prototype.hasOwnProperty.call(STATUS_TO_MAVATAR_MODE, st)
    ? STATUS_TO_MAVATAR_MODE[st]
    : null;
}

/**
 * Crisp natural blink curve (160ms total) that jumps swiftly across the 0.3..0.75
 * threshold (avoiding procedural bar ghosting) and holds eyeOpen=0.0 for 100ms
 * (> 60ms EYE_FADE_SEC) so every blink closes 100% cleanly with curved lashes.
 */
export function computeFullBlinkOpen(blinkAgeSec) {
  if (!Number.isFinite(blinkAgeSec) || blinkAgeSec < 0 || blinkAgeSec >= 0.16) return 1.0;
  if (blinkAgeSec < 0.02) {
    return 1.0 - (blinkAgeSec / 0.02) * 0.85;
  }
  if (blinkAgeSec < 0.12) {
    return 0.0;
  }
  const t = (blinkAgeSec - 0.12) / 0.04;
  return 0.35 + t * 0.65;
}

const archiveCache = new Map();

async function fetchMavatarBuffer(url) {
  if (archiveCache.has(url)) return archiveCache.get(url);
  const p = fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
    return res.arrayBuffer();
  }).catch((err) => {
    archiveCache.delete(url);
    throw err;
  });
  archiveCache.set(url, p);
  return p;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export const FOCUS_WORK_MOTION = Object.freeze({
  codingBreathPeriodSec: 3.8,
  workingBreathPeriodSec: 3.9,
  thinkingBreathPeriodSec: 4.2,
  eyeScanLinePeriodSec: 3.4,
  nodPeriodSec: 5.0,
  nodDurationSec: 1.1,
  nodPitchDeg: 1.5,
  nodTiltDeg: 1.25,
});

function smoothstep01(t) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

/**
 * Compute calm Live2D-style motion parameters for quiet focus states:
 *   - writing / coding / working: calm ~3.8s breathing, gaze angled slightly down to foreground deck + periodic micro-nod
 *   - reading / searching / browser: slow left->right eye scan + line return + 4-6s micro-nod
 *   - thinking / planning: gentle up-side contemplative gaze + subtle 4.2s breathing + periodic tilt
 *   - terminal / delegating / listening: attentive centered focus + 3.9s breathing + periodic nod
 */
export function computeFocusWorkMotion(elapsed, {
  activity = 'reading',
  smoothX = 0,
  smoothY = 0,
  blinkVal = 1.0,
} = {}) {
  const act = String(activity || 'reading').toLowerCase();
  const isThinking = act === 'thinking' || act === 'planning';
  const isCoding = act === 'writing' || act === 'coding' || act === 'working';
  const isReadingScan = act === 'reading' || act === 'searching' || act === 'browser';

  const breathPeriodSec = isThinking
    ? FOCUS_WORK_MOTION.thinkingBreathPeriodSec
    : isCoding
    ? FOCUS_WORK_MOTION.codingBreathPeriodSec
    : FOCUS_WORK_MOTION.workingBreathPeriodSec;
  const breath = 0.5 + 0.5 * Math.sin((elapsed * Math.PI * 2) / breathPeriodSec);

  // Subtle 1.2deg - 1.6deg nod/tilt pulse every 5.0s (inside 4-6s Live2D comfort band)
  const nodPeriod = FOCUS_WORK_MOTION.nodPeriodSec;
  const cycleIdx = Math.floor(elapsed / nodPeriod);
  const nodLocal = elapsed - cycleIdx * nodPeriod;
  let nodBell = 0;
  if (nodLocal >= 0.4 && nodLocal <= 0.4 + FOCUS_WORK_MOTION.nodDurationSec) {
    const s = Math.sin(((nodLocal - 0.4) / FOCUS_WORK_MOTION.nodDurationSec) * Math.PI);
    nodBell = s * s;
  }
  const tiltDir = cycleIdx % 2 === 0 ? 1 : -1;
  const nodY = -FOCUS_WORK_MOTION.nodPitchDeg * nodBell;
  const nodZ = FOCUS_WORK_MOTION.nodTiltDeg * nodBell * tiltDir;

  if (isCoding) {
    return {
      eyeOpen: blinkVal,
      breathPeriodSec,
      breath,
      angleX: clamp(smoothX * 2.2 + Math.sin(elapsed * 0.42) * 0.75, -7, 7),
      angleY: clamp(-2.4 - smoothY * 1.1 + breath * 0.45 + nodY, -8, 4),
      angleZ: clamp(Math.sin(elapsed * 0.3) * 0.35 + nodZ * 0.75, -5, 5),
      bodyAngleX: clamp(smoothX * 0.45, -1.5, 1.5),
      bodyAngleZ: clamp(Math.sin(elapsed * 0.25) * 0.22 + nodZ * 0.12, -1.5, 1.5),
      gazeX: clamp(Math.sin(elapsed * 0.55) * 0.14 + smoothX * 0.18, -0.55, 0.55),
      gazeY: clamp(-0.24 - smoothY * 0.10 + Math.cos(elapsed * 0.45) * 0.025, -0.5, 0.2),
      armSwingL: 0.015 * breath,
      armSwingR: 0.015 * breath,
      elbowBendL: 0.14,
      elbowBendR: 0.14,
    };
  }

  if (isThinking) {
    return {
      eyeOpen: blinkVal,
      breathPeriodSec,
      breath,
      angleX: clamp(-3.8 + smoothX * 4.2 + Math.sin(elapsed * 0.45) * 0.8, -10, 10),
      angleY: clamp(2.6 - smoothY * 2.2 + breath * 0.7 + nodY * 0.65, -8, 10),
      angleZ: clamp(-4.2 + Math.sin(elapsed * 0.38) * 0.7 + nodZ * 0.85, -9, 9),
      bodyAngleX: clamp(smoothX * 1.1 + Math.sin(elapsed * 0.35) * 0.4, -3, 3),
      bodyAngleZ: clamp(Math.sin(elapsed * 0.35) * 0.55 + nodZ * 0.25, -3, 3),
      gazeX: clamp(-0.34 + smoothX * 0.22 + Math.sin(elapsed * 0.45) * 0.09, -0.75, 0.75),
      gazeY: clamp(0.26 - smoothY * 0.16 + Math.cos(elapsed * 0.35) * 0.05, -0.4, 0.75),
      armSwingL: 0.02 * breath,
      armSwingR: 0.02 * breath,
      elbowBendL: 0.08,
      elbowBendR: 0.08,
    };
  }

  if (isReadingScan) {
    const linePeriod = FOCUS_WORK_MOTION.eyeScanLinePeriodSec;
    const lineIdx = Math.floor(elapsed / linePeriod);
    const phase = (elapsed - lineIdx * linePeriod) / linePeriod;
    const scanSweep = phase < 0.80
      ? -0.44 + smoothstep01(phase / 0.80) * 0.88
      : 0.44 - smoothstep01((phase - 0.80) / 0.20) * 0.88;
    const lineStep = (lineIdx % 3) * 0.06;
    const nextLineStep = ((lineIdx + 1) % 3) * 0.06;
    const lineBlend = phase >= 0.80 ? smoothstep01((phase - 0.80) / 0.20) : 0;
    const lineY = -0.16 - (lineStep + (nextLineStep - lineStep) * lineBlend);

    return {
      eyeOpen: blinkVal,
      breathPeriodSec,
      breath,
      angleX: clamp(smoothX * 2.6 + scanSweep * 1.6, -8, 8),
      angleY: clamp(-1.8 - smoothY * 1.4 + breath * 0.55 + nodY, -8, 6),
      angleZ: clamp(Math.sin(elapsed * 0.32) * 0.5 + nodZ, -6, 6),
      bodyAngleX: clamp(smoothX * 0.8 + Math.sin(elapsed * 0.28) * 0.35, -2.5, 2.5),
      bodyAngleZ: clamp(Math.sin(elapsed * 0.28) * 0.4 + nodZ * 0.2, -2.5, 2.5),
      gazeX: clamp(scanSweep + smoothX * 0.16, -0.75, 0.75),
      gazeY: clamp(lineY - smoothY * 0.10, -0.55, 0.35),
      armSwingL: 0.03 * breath,
      armSwingR: 0.03 * breath,
      elbowBendL: 0.12,
      elbowBendR: 0.12,
    };
  }

  // Calm terminal / delegating / listening focus
  return {
    eyeOpen: blinkVal,
    breathPeriodSec,
    breath,
    angleX: clamp(smoothX * 3.0 + Math.sin(elapsed * 0.42) * 1.1, -9, 9),
    angleY: clamp(-1.5 - smoothY * 1.6 + breath * 0.6 + nodY, -8, 6),
    angleZ: clamp(Math.sin(elapsed * 0.36) * 0.55 + nodZ, -6, 6),
    bodyAngleX: clamp(smoothX * 0.9 + Math.sin(elapsed * 0.3) * 0.4, -2.5, 2.5),
    bodyAngleZ: clamp(Math.sin(elapsed * 0.3) * 0.45 + nodZ * 0.2, -2.5, 2.5),
    gazeX: clamp(Math.sin(elapsed * 0.48) * 0.16 + smoothX * 0.22, -0.65, 0.65),
    gazeY: clamp(-0.14 - smoothY * 0.14, -0.5, 0.35),
    armSwingL: 0.03 * breath,
    armSwingR: 0.03 * breath,
    elbowBendL: 0.10,
    elbowBendR: 0.10,
  };
}

function syncCanvasSize(c) {
  if (!c) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const host = c.parentElement;
  const cw = c.clientWidth || host?.clientWidth || 175;
  const ch = c.clientHeight || host?.clientHeight || 202;
  const w = Math.max(1, Math.round(cw * dpr));
  const h = Math.max(1, Math.round(ch * dpr));
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
}

export function createMavatarPetController({
  canvas,
  grabCanvas = null,
  mavatarBaseUrl = '/mavatar',
  resolveMavatarBytes = null,
  initialSkin = 'default',
  onReady = null,
  onFallback = null,
} = {}) {
  const standCanvas = canvas;
  const napeCanvas = grabCanvas || (() => {
    const c = document.createElement('canvas');
    c.className = 'gp-mavatar-canvas gp-mavatar-grab';
    c.setAttribute('data-variant', 'grab_nape');
    c.setAttribute('aria-hidden', 'true');
    if (standCanvas && standCanvas.parentElement) {
      standCanvas.parentElement.appendChild(c);
    }
    return c;
  })();
  napeCanvas.setAttribute('data-variant', 'grab_nape');

  let standAvatar = null;
  let grabAvatar = null;
  let activeSkin = MAVATAR_SKINS.includes(initialSkin) ? initialSkin : 'default';
  let activeMode = 'idle';
  let activeActivity = 'reading';
  let modeEnteredAt = 0;
  let visible = false;
  let destroyed = false;
  let failed = false;
  let lastError = null;
  let loadSeq = 0;

  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let dragVx = 0;
  let dragAngleDeg = 0;

  let rafId = 0;
  let lastTs = 0;
  let elapsed = 0;
  let nextBlinkAt = 2.6;
  let blinkStartAt = -10;
  let pokeShyUntilMs = 0;

  function isPokeShyActive(nowMs = performance.now()) {
    return pokeShyUntilMs > nowMs && activeMode !== 'grab_nape' && activeMode !== 'sleeping' && activeMode !== 'stretch';
  }

  function applyExpressionForMode(mode) {
    if (!standAvatar) return;
    // Strictly never use 'halfLidded' anywhere.
    if (mode === 'happy' || isPokeShyActive()) {
      standAvatar.setExpression('smile');
    } else {
      standAvatar.setExpression('neutral');
    }
  }

  function syncActiveCanvasClasses() {
    const showStand = visible && activeMode !== 'grab_nape' && Boolean(standAvatar);
    const showGrab = visible && activeMode === 'grab_nape' && Boolean(grabAvatar);
    if (standCanvas) standCanvas.classList.toggle('is-active', showStand);
    if (napeCanvas) {
      if (standCanvas && standCanvas.parentElement && napeCanvas.parentElement !== standCanvas.parentElement) {
        standCanvas.parentElement.appendChild(napeCanvas);
      }
      napeCanvas.classList.toggle('is-active', showGrab);
    }
  }

  function stepFrame(ts) {
    rafId = 0;
    if (destroyed || !visible || document.hidden) return;

    const dt = lastTs ? clamp((ts - lastTs) / 1000, 0.004, 0.05) : 1 / 60;
    lastTs = ts;
    elapsed += dt;

    const k = 1 - Math.exp(-dt * 8.5);
    smoothX += (pointerX - smoothX) * k;
    smoothY += (pointerY - smoothY) * k;

    if (activeMode === 'grab_nape' && grabAvatar) {
      syncCanvasSize(napeCanvas);
      const t = elapsed;
      const sway = Math.sin(t * 4.4);
      const kick = Math.sin(t * 5.8);
      const velTerm = clamp(dragVx / 520, -1.25, 1.25);
      const breath = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * 0.45);
      grabAvatar.setExpression('neutral');
      grabAvatar.setParameters({
        angleX: clamp(-velTerm * 14.0 + sway * 5.5, -24, 24),
        angleY: clamp(-5.0 + Math.sin(t * 3.6) * 3.2, -12, 8),
        angleZ: clamp(-dragAngleDeg * 0.65 + sway * 7.5, -24, 24),
        bodyAngleX: clamp(-velTerm * 8.2 + sway * 2.2, -10, 10),
        bodyAngleZ: clamp(-dragAngleDeg * 0.58 - velTerm * 3.0 + sway * 5.5, -10, 10),
        gazeX: 0,
        gazeY: 0,
        eyeLOpen: 1.0,
        eyeROpen: 1.0,
        eyeSmile: 0,
        eyeSmileL: 0,
        armSwingL: clamp(0.42 + kick * 0.55 - velTerm * 0.45, -1, 1),
        armSwingR: clamp(0.42 - kick * 0.55 + velTerm * 0.45, -1, 1),
        elbowBendL: clamp(0.32 + 0.24 * Math.sin(t * 5.8), 0, 1),
        elbowBendR: clamp(0.32 + 0.24 * Math.cos(t * 5.8), 0, 1),
        breath,
      }, 1);
      grabAvatar.advance(dt, 1 / dt);
      rafId = requestAnimationFrame(stepFrame);
      return;
    }

    if (!standAvatar) return;
    syncCanvasSize(standCanvas);

    const pokeShyNow = isPokeShyActive();
    const effectiveMode = pokeShyNow ? 'happy' : activeMode;
    applyExpressionForMode(effectiveMode);

    // Schedule crisp blinks during open-eye modes
    const allowsBlink =
      effectiveMode === 'idle' ||
      effectiveMode === 'working' ||
      effectiveMode === 'thinking' ||
      effectiveMode === 'sulk' ||
      (effectiveMode === 'stretch' && elapsed - modeEnteredAt >= 2.05);

    if (allowsBlink && elapsed >= nextBlinkAt) {
      blinkStartAt = elapsed;
      nextBlinkAt = elapsed + 3.2 + (Math.sin(elapsed * 12.9898) * 0.5 + 0.5) * 2.4;
    }
    const blinkVal = computeFullBlinkOpen(elapsed - blinkStartAt);

    const breathFreq = effectiveMode === 'sleeping'
      ? 0.22
      : effectiveMode === 'thinking'
      ? 1 / FOCUS_WORK_MOTION.thinkingBreathPeriodSec
      : effectiveMode === 'working'
      ? 1 / FOCUS_WORK_MOTION.workingBreathPeriodSec
      : 0.31;
    let breath = 0.5 + 0.5 * Math.sin(elapsed * Math.PI * 2 * breathFreq);

    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;
    let bodyAngleX = 0;
    let bodyAngleZ = 0;
    let gazeX = 0;
    let gazeY = 0;
    let eyeOpen = 1.0;
    let eyeSmile = 0.0;
    let blush = 0.0;
    let browY = 0.0;
    let browAngle = 0.0;
    let armSwingL = 0.0;
    let armSwingR = 0.0;
    let elbowBendL = 0.0;
    let elbowBendR = 0.0;

    if (effectiveMode === 'sleeping') {
      eyeOpen = 0.0;
      angleX = Math.sin(elapsed * 0.5) * 2.0;
      angleY = -6.5 + breath * 2.6;
      angleZ = 5.5 + Math.sin(elapsed * 0.4) * 1.4;
      bodyAngleZ = 1.5;
    } else if (effectiveMode === 'working' || effectiveMode === 'thinking') {
      const m = computeFocusWorkMotion(elapsed, {
        activity: effectiveMode === 'thinking' ? 'thinking' : activeActivity,
        smoothX,
        smoothY,
        blinkVal,
      });
      eyeOpen = m.eyeOpen;
      breath = m.breath;
      angleX = m.angleX;
      angleY = m.angleY;
      angleZ = m.angleZ;
      bodyAngleX = m.bodyAngleX;
      bodyAngleZ = m.bodyAngleZ;
      gazeX = m.gazeX;
      gazeY = m.gazeY;
      armSwingL = m.armSwingL;
      armSwingR = m.armSwingR;
      elbowBendL = m.elbowBendL;
      elbowBendR = m.elbowBendR;
    } else if (effectiveMode === 'happy') {
      // Cute ^ ^ curved smile eyes + rosy blush + bouncy playful sway
      eyeOpen = 0.0;
      eyeSmile = 1.0;
      blush = pokeShyNow ? 0.68 : 0.45;
      browY = 0.22;
      angleX = clamp(Math.sin(elapsed * 3.8) * 8.5 + smoothX * 5.0, -18, 18);
      angleY = clamp(Math.abs(Math.sin(elapsed * 4.4)) * 5.5 + breath * 1.5, -8, 15);
      angleZ = clamp(Math.sin(elapsed * 3.8) * 7.8, -13, 13);
      bodyAngleX = clamp(Math.sin(elapsed * 3.8) * 2.8, -6, 6);
      bodyAngleZ = clamp(Math.sin(elapsed * 3.8 + 0.3) * 3.6, -7, 7);
    } else if (effectiveMode === 'stretch') {
      // Soft closed eyes while stretching upward & tilting back (~1.85s), then smoothly open eyes
      const age = Math.max(0, elapsed - modeEnteredAt);
      if (age < 1.85) {
        const u = Math.sin((age / 1.85) * Math.PI);
        eyeOpen = 0.0;
        angleY = 18.0 * u;
        angleZ = Math.sin(age * 2.1) * 4.5 * u;
        bodyAngleX = clamp(-5.5 * u, -8, 8);
        bodyAngleZ = Math.sin(age * 2.1) * 2.8 * u;
        armSwingL = -0.55 * u;
        armSwingR = -0.55 * u;
        elbowBendL = 0.15 * u;
        elbowBendR = 0.15 * u;
      } else if (age < 2.1) {
        const reopen = (age - 1.85) / 0.25;
        eyeOpen = clamp(reopen, 0, 1);
        angleY = breath * 1.6;
        angleZ = Math.sin(elapsed * 0.6) * 1.6;
      } else {
        eyeOpen = blinkVal;
        angleY = breath * 1.6;
        angleZ = Math.sin(elapsed * 0.6) * 1.6;
      }
    } else if (effectiveMode === 'sulk') {
      // Bright open eyes + slightly lowered head gentle sway (NEVER halfLidded)
      eyeOpen = blinkVal;
      browY = -0.28;
      browAngle = -0.35;
      angleX = clamp(Math.sin(elapsed * 1.4) * 3.5 + smoothX * 4.0, -12, 12);
      angleY = clamp(-9.5 + breath * 1.2, -16, 4);
      angleZ = clamp(Math.sin(elapsed * 2.4) * 5.0, -10, 10);
      bodyAngleZ = clamp(Math.sin(elapsed * 2.4) * 2.2, -5, 5);
      gazeX = clamp(Math.sin(elapsed * 1.2) * 0.22 + smoothX * 0.3, -0.7, 0.7);
      gazeY = -0.35;
    } else {
      // idle: responsive mouse tracking + organic breath/hair + crisp full blinks
      eyeOpen = blinkVal;
      angleX = clamp(smoothX * 22.0 + Math.sin(elapsed * 0.7) * 2.8, -28, 28);
      angleY = clamp(-smoothY * 15.0 + Math.cos(elapsed * 0.55) * 1.8 + breath * 1.4, -20, 20);
      angleZ = clamp(-smoothX * 6.5 + Math.sin(elapsed * 0.45) * 2.0, -11, 11);
      bodyAngleX = clamp(smoothX * 5.5, -8, 8);
      bodyAngleZ = clamp(Math.sin(elapsed * 0.45) * 1.8, -5, 5);
      gazeX = clamp(smoothX * 0.95, -1, 1);
      gazeY = clamp(-smoothY * 0.85, -1, 1);
    }

    standAvatar.setParameters({
      angleX,
      angleY,
      angleZ,
      bodyAngleX,
      bodyAngleZ,
      gazeX,
      gazeY,
      eyeLOpen: eyeOpen,
      eyeROpen: eyeOpen,
      eyeSmile,
      eyeSmileL: eyeSmile,
      blush,
      browY,
      browAngle,
      armSwingL,
      armSwingR,
      elbowBendL,
      elbowBendR,
      breath,
    }, 1);
    standAvatar.advance(dt, 1 / dt);

    rafId = requestAnimationFrame(stepFrame);
  }

  function ensureLoop() {
    if (!rafId && !destroyed && visible && !document.hidden && (standAvatar || grabAvatar)) {
      lastTs = 0;
      rafId = requestAnimationFrame(stepFrame);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  async function loadSingleAvatar(targetCanvas, archiveKey, url) {
    let bytes = typeof resolveMavatarBytes === 'function' ? resolveMavatarBytes(archiveKey) : null;
    if (!bytes) {
      const buf = await fetchMavatarBuffer(url);
      bytes = new Uint8Array(buf.slice(0));
    }
    if (!bytes) throw new Error(`Missing mavatar archive ${archiveKey}`);
    const av = await loadMeshAvatar(targetCanvas, bytes, { manual: true });
    av.setAutoIdle(false);
    av.setAutoMotion(false);
    return av;
  }

  async function loadSkin(skinName) {
    const safeSkin = MAVATAR_SKINS.includes(skinName) ? skinName : 'default';
    if (standAvatar && grabAvatar && safeSkin === activeSkin) return true;
    const seq = ++loadSeq;
    activeSkin = safeSkin;
    const base = mavatarBaseUrl.replace(/\/$/, '');
    try {
      syncCanvasSize(standCanvas);
      syncCanvasSize(napeCanvas);
      const nextStand = await loadSingleAvatar(standCanvas, safeSkin, `${base}/${safeSkin}.mavatar`);
      if (destroyed || seq !== loadSeq) {
        try { nextStand.destroy(); } catch {}
        return false;
      }
      let nextGrab = null;
      try {
        nextGrab = await loadSingleAvatar(napeCanvas, `${safeSkin}-grab-nape`, `${base}/${safeSkin}-grab-nape.mavatar`);
      } catch {
        nextGrab = null;
      }
      if (destroyed || seq !== loadSeq) {
        try { nextStand.destroy(); } catch {}
        try { nextGrab?.destroy(); } catch {}
        return false;
      }
      if (standAvatar) {
        try { standAvatar.destroy(); } catch {}
      }
      if (grabAvatar) {
        try { grabAvatar.destroy(); } catch {}
      }
      standAvatar = nextStand;
      grabAvatar = nextGrab;
      failed = false;
      applyExpressionForMode(activeMode);
      syncActiveCanvasClasses();
      if (typeof onReady === 'function') onReady();
      ensureLoop();
      return true;
    } catch (err) {
      if (seq === loadSeq) {
        failed = true;
        lastError = String(err?.message || err);
        if (typeof onFallback === 'function') onFallback(err);
      }
      return false;
    }
  }

  const onVisibility = () => {
    if (document.hidden) stopLoop();
    else ensureLoop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  void loadSkin(activeSkin);

  return {
    setMode(mode, { activity = '' } = {}) {
      if (activity) activeActivity = String(activity);
      if (!mode) {
        visible = false;
        syncActiveCanvasClasses();
        stopLoop();
        return;
      }
      if (mode !== activeMode) {
        activeMode = mode;
        modeEnteredAt = elapsed;
        applyExpressionForMode(mode);
      }
      visible = true;
      syncActiveCanvasClasses();
      ensureLoop();
    },
    setActivity(activity) {
      if (activity) activeActivity = String(activity);
    },
    setSkin(skinName) {
      const safeSkin = MAVATAR_SKINS.includes(skinName) ? skinName : 'default';
      if (safeSkin !== activeSkin) {
        void loadSkin(safeSkin);
      }
    },
    setPointer(nx, ny) {
      pointerX = clamp(nx, -1, 1);
      pointerY = clamp(ny, -1, 1);
    },
    setDragMotion({ vx = 0, angleDeg = 0 } = {}) {
      dragVx = Number.isFinite(vx) ? vx : 0;
      dragAngleDeg = Number.isFinite(angleDeg) ? angleDeg : 0;
    },
    triggerPokeShy(durationMs = 2800) {
      const dur = Math.max(1200, Number(durationMs) || 2800);
      pokeShyUntilMs = performance.now() + dur;
      applyExpressionForMode('happy');
    },
    clearPokeShy() {
      pokeShyUntilMs = 0;
      applyExpressionForMode(activeMode);
    },
    isReadyForMode(mode) {
      if (failed) return false;
      if (mode === 'grab_nape') return Boolean(grabAvatar);
      return Boolean(standAvatar);
    },
    isReady() {
      return Boolean(standAvatar) && !failed;
    },
    getLastError() {
      return lastError;
    },
    destroy() {
      destroyed = true;
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibility);
      if (standAvatar) {
        try { standAvatar.destroy(); } catch {}
        standAvatar = null;
      }
      if (grabAvatar) {
        try { grabAvatar.destroy(); } catch {}
        grabAvatar = null;
      }
      try { if (!grabCanvas && napeCanvas.parentElement) napeCanvas.remove(); } catch {}
    },
  };
}
