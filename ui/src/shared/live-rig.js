/**
 * Shared Style-A Live2D-grade layered Rig renderer & motion presets.
 *
 * Uses a single master character (idle.webp split into 6 GPU-composited layers):
 *   z=1: live-tail.webp        (pivot 71.3% 78.4%)
 *   z=2: live-ear-l/r.webp     (pivots 26.7% 18.4% & 63.6% 15.0%)
 *   z=3: live-body / live-body-blank.webp
 *   z=4: live-expr-<name>.webp (aligned 4x supersampled native expressions)
 *   z=5: live-bangs.webp       (original bangs strictly occluding upper eyes)
 *
 * Pure JS/CSS, GPU-only (transform/opacity), zero layout thrash, auto-fallback
 * to single-sprite rendering if a skin does not provide live-*.webp layers.
 */

export const LIVE_RIG_CORE_FILES = Object.freeze([
  'live-tail.webp',
  'live-ear-l.webp',
  'live-ear-r.webp',
  'live-body.webp',
  'live-body-blank.webp',
  'live-bangs.webp',
]);

export const LIVE_RIG_EXPRESSIONS = Object.freeze([
  'idle',
  'blink',
  'happy',
  'squint',
  'thinking',
  'sleeping',
  'surprised',
]);

export const LIVE_RIG_PIVOTS = Object.freeze({
  earL: '26.7% 18.4%',
  earR: '63.6% 15.0%',
  tail: '71.3% 78.4%',
});

/**
 * Verify that a skin/resolver provides all 6 core live-rig layers.
 * Accepts resolveSrc(file) -> url string (or empty string if missing).
 */
export function hasLiveRigSprites(hasSpriteFn) {
  if (typeof hasSpriteFn !== 'function') return false;
  return LIVE_RIG_CORE_FILES.every((f) => Boolean(hasSpriteFn(f)));
}

/**
 * Map a pet status/pose into a deterministic layered Rig preset.
 * Special full-body poses (loaf, grabbed, edge-peek) return useSingleFallback=true
 * so they keep their dedicated silhouette sprites (Option B).
 */
export function mapStatusToLiveRigPreset(status = 'idle', opts = {}) {
  const s = String(status || 'idle').toLowerCase();
  const { headpat = false, peeking = false, dragging = false, overrideSprite = '' } = opts;

  if (dragging) {
    return { expr: 'squint', earMode: 'airplane', tailMode: 'rest', headTiltDeg: 0, useSingleFallback: true };
  }
  if (peeking || overrideSprite === 'edge_right_peek.webp' || overrideSprite === 'edge_left_peek.webp') {
    return { expr: 'idle', earMode: 'idle', tailMode: 'idle', headTiltDeg: 0, useSingleFallback: true };
  }
  if (s === 'loaf' || overrideSprite === 'loaf.webp' || overrideSprite === 'chibi/f19.webp') {
    return { expr: 'idle', earMode: 'idle', tailMode: 'rest', headTiltDeg: 0, useSingleFallback: true };
  }
  if (headpat || s === 'pat') {
    return { expr: 'squint', earMode: 'perk', tailMode: 'wag', headTiltDeg: 1.5, useSingleFallback: false };
  }
  if (
    s === 'thinking' || s === 'planning' || s === 'reading' || s === 'writing' ||
    s === 'coding' || s === 'searching' || s === 'running' || s === 'delegating' ||
    s === 'terminal' || s === 'vision'
  ) {
    return { expr: 'thinking', earMode: 'think', tailMode: 'think', headTiltDeg: -2.4, useSingleFallback: false };
  }
  if (
    s === 'happy' || s === 'celebrating' || s === 'proud' || s === 'praising' ||
    s === 'coaxed' || s === 'forgiven' || s === 'drink' || s === 'stretch'
  ) {
    return { expr: 'happy', earMode: 'perk', tailMode: 'wag', headTiltDeg: 0, useSingleFallback: false };
  }
  if (s === 'sleeping' || s === 'tired' || s === 'yawn') {
    return { expr: 'sleeping', earMode: 'rest', tailMode: 'rest', headTiltDeg: 2.0, useSingleFallback: false };
  }
  if (s === 'surprised' || s === 'waiting_approval' || s === 'asking' || s === 'oops') {
    return { expr: 'surprised', earMode: 'perk', tailMode: 'alert', headTiltDeg: 0, useSingleFallback: false };
  }
  if (s === 'dizzy' || s === 'redhot' || s === 'puffed' || s === 'sulk' || s === 'error') {
    return { expr: 'squint', earMode: 'airplane', tailMode: 'alert', headTiltDeg: 0, useSingleFallback: false };
  }
  if (s === 'floating' || s === 'float') {
    return { expr: 'happy', earMode: 'perk', tailMode: 'idle', headTiltDeg: 0, useSingleFallback: false };
  }
  return { expr: 'idle', earMode: 'idle', tailMode: 'idle', headTiltDeg: 0, useSingleFallback: false };
}

export function getNextBlinkDelayMs(rand = Math.random) {
  const r = Math.max(0, Math.min(1, Number(rand()) || 0));
  return Math.round(3500 + r * 2000); // 3.5s - 5.5s
}

export function getNextEarTwitchDelayMs(rand = Math.random) {
  const r = Math.max(0, Math.min(1, Number(rand()) || 0));
  return Math.round(4800 + r * 4200); // 4.8s - 9.0s
}

export function getExprSpriteFile(expr) {
  if (!expr || expr === 'idle') return '';
  return `live-expr-${expr}.webp`;
}

export const LIVE_RIG_CSS = `
@keyframes lrTailIdle {
  0%, 100% { transform: rotate(-4deg); }
  50% { transform: rotate(7deg); }
}
@keyframes lrTailThink {
  0%, 100% { transform: rotate(-7deg); }
  45% { transform: rotate(4deg); }
  70% { transform: rotate(2deg); }
}
@keyframes lrTailWag {
  0%, 100% { transform: rotate(-16deg); }
  50% { transform: rotate(13deg); }
}
@keyframes lrTailAlert {
  0%, 100% { transform: rotate(-11deg); }
  50% { transform: rotate(8deg); }
}
@keyframes lrEarLPerk {
  0%, 100% { transform: rotate(5deg); }
  50% { transform: rotate(10deg); }
}
@keyframes lrEarRPerk {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(-10deg); }
}
@keyframes lrEarLTwitch {
  0%, 100% { transform: rotate(0deg); }
  28% { transform: rotate(-11deg); }
  58% { transform: rotate(4deg); }
  82% { transform: rotate(-4deg); }
}
@keyframes lrEarRTwitch {
  0%, 100% { transform: rotate(0deg); }
  28% { transform: rotate(11deg); }
  58% { transform: rotate(-4deg); }
  82% { transform: rotate(4deg); }
}
.lr-stage {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform-origin: center bottom;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-stage > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}
.lr-tail {
  z-index: 1;
  transform-origin: ${LIVE_RIG_PIVOTS.tail};
  transition: transform 220ms ease-out;
}
.lr-ear-l {
  z-index: 2;
  transform-origin: ${LIVE_RIG_PIVOTS.earL};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-ear-r {
  z-index: 2;
  transform-origin: ${LIVE_RIG_PIVOTS.earR};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.lr-body { z-index: 3; }
.lr-expr { z-index: 4; }
.lr-bangs { z-index: 5; }

.lr-stage[data-tail="idle"] .lr-tail { animation: lrTailIdle 3.2s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.lr-stage[data-tail="think"] .lr-tail { animation: lrTailThink 2.3s ease-in-out infinite; }
.lr-stage[data-tail="wag"] .lr-tail { animation: lrTailWag 0.52s ease-in-out infinite; }
.lr-stage[data-tail="alert"] .lr-tail { animation: lrTailAlert 0.68s ease-in-out infinite; }
.lr-stage[data-tail="rest"] .lr-tail { animation: none; transform: rotate(16deg); }

.lr-stage[data-ear="idle"] .lr-ear-l,
.lr-stage[data-ear="idle"] .lr-ear-r { transform: rotate(0deg); }
.lr-stage[data-ear="think"] .lr-ear-l { transform: rotate(-6deg); }
.lr-stage[data-ear="think"] .lr-ear-r { transform: rotate(3deg); }
.lr-stage[data-ear="perk"] .lr-ear-l { animation: lrEarLPerk 0.72s ease-in-out infinite; }
.lr-stage[data-ear="perk"] .lr-ear-r { animation: lrEarRPerk 0.72s ease-in-out infinite; }
.lr-stage[data-ear="rest"] .lr-ear-l { transform: rotate(-10deg); }
.lr-stage[data-ear="rest"] .lr-ear-r { transform: rotate(10deg); }
.lr-stage[data-ear="airplane"] .lr-ear-l { transform: rotate(-22deg); }
.lr-stage[data-ear="airplane"] .lr-ear-r { transform: rotate(22deg); }

.lr-stage.lr-twitch-l .lr-ear-l { animation: lrEarLTwitch 340ms cubic-bezier(0.22, 1, 0.36, 1) 1; }
.lr-stage.lr-twitch-r .lr-ear-r { animation: lrEarRTwitch 340ms cubic-bezier(0.22, 1, 0.36, 1) 1; }
`;

/**
 * Render the 6-layer Live2D-style HTML markup for a given preset & sprite resolver.
 */
export function renderLiveRigHtml(preset, resolveSrc, opts = {}) {
  const expr = preset?.expr || 'idle';
  const earMode = preset?.earMode || 'idle';
  const tailMode = preset?.tailMode || 'idle';
  const tilt = Number(preset?.headTiltDeg || 0);
  const mirror = Boolean(opts.mirrorLeft);
  const esc = opts.escHtml || ((s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));

  const isIdleFace = expr === 'idle';
  const bodyFile = isIdleFace ? 'live-body.webp' : 'live-body-blank.webp';
  const exprFile = isIdleFace ? '' : getExprSpriteFile(expr);
  const tfParts = [];
  if (mirror) tfParts.push('scaleX(-1)');
  if (Math.abs(tilt) > 0.05) tfParts.push(`rotate(${tilt.toFixed(1)}deg)`);
  const stageStyle = tfParts.length ? ` style="transform:${tfParts.join(' ')}"` : '';

  return (
    `<div class="lr-stage" data-expr="${esc(expr)}" data-ear="${esc(earMode)}" data-tail="${esc(tailMode)}"${stageStyle}>` +
      `<img class="lr-tail" src="${esc(resolveSrc('live-tail.webp'))}" alt="" />` +
      `<img class="lr-ear-l" src="${esc(resolveSrc('live-ear-l.webp'))}" alt="" />` +
      `<img class="lr-ear-r" src="${esc(resolveSrc('live-ear-r.webp'))}" alt="" />` +
      `<img class="lr-body" src="${esc(resolveSrc(bodyFile))}" alt="Gemini 娘" />` +
      (exprFile ? `<img class="lr-expr" src="${esc(resolveSrc(exprFile))}" alt="" />` : '') +
      (exprFile ? `<img class="lr-bangs" src="${esc(resolveSrc('live-bangs.webp'))}" alt="" />` : '') +
    `</div>`
  );
}
