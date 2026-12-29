import {
  STATUS_LABELS,
  MAIN_SPRITE_MAP,
  CHIBI_SPRITE_MAP,
  escHtml,
} from './shared/status-model.js';
import {
  LIVE_RIG_CSS,
  hasLiveRigSprites,
  mapStatusToLiveRigPreset,
  renderLiveRigHtml,
} from './shared/live-rig.js';
import { WORK_PROP_CSS } from './shared/bongo-prop-overlay.js';
import { HEAD_ACCESSORY_CSS } from './shared/head-accessory-overlay.js';
import { BUBBLE_THEME_CSS } from './shared/bubble-themes.js';

export { STATUS_LABELS, MAIN_SPRITE_MAP, CHIBI_SPRITE_MAP, escHtml };

export const AVATAR_CSS = `
${LIVE_RIG_CSS}
${HEAD_ACCESSORY_CSS}
${BUBBLE_THEME_CSS}
@keyframes floatSlow {
  0% { transform: translate3d(0px, 0px, 0) scaleX(1) scaleY(1) rotate(0deg); }
  28% { transform: translate3d(0.5px, -2.8px, 0) scaleX(0.992) scaleY(1.016) rotate(0.45deg); }
  54% { transform: translate3d(0px, -4.2px, 0) scaleX(0.988) scaleY(1.022) rotate(0deg); }
  78% { transform: translate3d(-0.5px, -1.8px, 0) scaleX(0.996) scaleY(1.008) rotate(-0.4deg); }
  100% { transform: translate3d(0px, 0px, 0) scaleX(1) scaleY(1) rotate(0deg); }
}
@keyframes floatZeroGDesktop {
  0% { transform: translate3d(0px, -2.5px, 0) rotate(-1.2deg); }
  25% { transform: translate3d(2px, -8.5px, 0) rotate(0.9deg); }
  52% { transform: translate3d(-0.8px, -11.5px, 0) rotate(1.6deg); }
  78% { transform: translate3d(-2px, -5.5px, 0) rotate(-0.8deg); }
  100% { transform: translate3d(0px, -2.5px, 0) rotate(-1.2deg); }
}
@keyframes desktopLandBounce {
  0% { transform: translate3d(0px, -2px, 0) scaleX(0.96) scaleY(1.05); }
  26% { transform: translate3d(0px, 3px, 0) scaleX(1.10) scaleY(0.89); }
  58% { transform: translate3d(0px, -4px, 0) scaleX(0.965) scaleY(1.04); }
  82% { transform: translate3d(0px, 1px, 0) scaleX(1.02) scaleY(0.985); }
  100% { transform: translate3d(0px, 0px, 0) scaleX(1) scaleY(1); }
}
@keyframes floatChibi {
  0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
  50% { transform: translateY(-4px) rotate(1.5deg); }
}
@keyframes celebrateJump {
  0%, 100% { transform: translateY(0px) scaleX(1) scaleY(1); }
  15% { transform: translateY(2px) scaleX(1.06) scaleY(0.94); }
  42% { transform: translateY(-9px) scaleX(0.96) scaleY(1.05); }
  72% { transform: translateY(2px) scaleX(1.05) scaleY(0.95); }
  88% { transform: translateY(-1px) scaleX(0.99) scaleY(1.01); }
}
@keyframes praiseLean {
  0%, 100% { transform: translate(0px, 0px) rotate(1deg); }
  50% { transform: translate(3px, -2px) rotate(4deg); }
}
@keyframes patHandBob {
  0%, 100% { transform: translateY(0px) rotate(-6deg); }
  40%, 55% { transform: translateY(6px) rotate(4deg); }
}
@keyframes sleepBreath {
  0%, 100% { transform: translateY(0px) scaleX(1) scaleY(1); }
  50% { transform: translateY(2px) scaleX(1.02) scaleY(0.98); }
}
@keyframes loafBreath {
  0%, 100% { transform: translateY(4px) scaleY(1) scaleX(1); }
  50% { transform: translateY(5.5px) scaleY(0.96) scaleX(1.04); }
}
@keyframes zzzFloat {
  0% { opacity: 0; transform: translate(0, 4px) scale(0.75); }
  40% { opacity: 1; }
  100% { opacity: 0; transform: translate(12px, -18px) scale(1.2); }
}
.gemini-float { transform-origin: center bottom; animation: floatSlow 3.6s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.gemini-float-zerog { transform-origin: center bottom; animation: floatZeroGDesktop 4.2s ease-in-out infinite; }
.gemini-nape-drag { transform-origin: 50% 8%; animation: none !important; will-change: transform; }
@keyframes thinkBreath {
  0%, 100% { transform: translate3d(0, 0, 0) scaleX(1) scaleY(1) rotate(0deg); }
  50% { transform: translate3d(0, -1.8px, 0) scaleX(0.994) scaleY(1.012) rotate(-1.0deg); }
}
.gemini-thinking { transform-origin: center bottom; animation: thinkBreath 4.0s ease-in-out infinite; }
#stage.static-focus .gemini-thinking { animation: none !important; }
.gemini-focus { transform-origin: center bottom; animation: none; }
${WORK_PROP_CSS}
@keyframes pokeJelly {
  0% { transform: translate3d(0px, 0px, 0) scale(1, 1); }
  22% { transform: translate3d(0px, 2px, 0) scale(1.09, 0.91); }
  52% { transform: translate3d(0px, -4px, 0) scale(0.95, 1.06); }
  76% { transform: translate3d(0px, 1px, 0) scale(1.025, 0.978); }
  100% { transform: translate3d(0px, 0px, 0) scale(1, 1); }
}
.gemini-poke-jelly { transform-origin: center bottom; animation: pokeJelly 0.48s cubic-bezier(0.22, 1, 0.36, 1) 1 !important; }
@keyframes stretchEase {
  0% { transform: translate3d(0px, 0px, 0) scale(1, 1) rotate(0deg); }
  22% { transform: translate3d(0px, -2px, 0) scale(0.98, 1.035) rotate(-1.2deg); }
  52% { transform: translate3d(0px, -4.5px, 0) scale(0.965, 1.07) rotate(-2.2deg); }
  76% { transform: translate3d(0px, -3px, 0) scale(0.975, 1.045) rotate(-1.4deg); }
  90% { transform: translate3d(0px, 1px, 0) scale(1.015, 0.985) rotate(0.4deg); }
  100% { transform: translate3d(0px, 0px, 0) scale(1, 1) rotate(0deg); }
}
.gemini-stretch { transform-origin: center bottom; animation: stretchEase 2.6s cubic-bezier(0.22, 1, 0.36, 1) 1; }
.gemini-land { transform-origin: center bottom; animation: desktopLandBounce 0.38s cubic-bezier(0.22, 1, 0.36, 1) 1; }
.gemini-celebrate { transform-origin: center bottom; animation: celebrateJump 0.95s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
.gemini-praise { transform-origin: center bottom; animation: praiseLean 0.85s ease-in-out infinite; }
.gemini-sleep { transform-origin: center bottom; animation: sleepBreath 3.6s ease-in-out infinite; }
.gemini-loaf { transform-origin: center bottom; animation: loafBreath 2.8s ease-in-out infinite; }
.power-save * { animation-play-state: paused !important; }
@keyframes rigPendulum { 0% { transform: rotate(-3deg) translateY(0px); } 50% { transform: rotate(0deg) translateY(-1.5px); } 100% { transform: rotate(3deg) translateY(0px); } }
@keyframes rigKickL { 0%, 100% { transform: rotate(9deg); } 50% { transform: rotate(-7deg); } }
@keyframes rigKickR { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(9deg); } }
@keyframes rigTail { 0% { transform: rotate(-8deg); } 100% { transform: rotate(8deg); } }
.desktop-rig { position: relative; width: 100%; height: 100%; pointer-events: none; transform-origin: center 14%; animation: rigPendulum 0.65s ease-in-out infinite alternate; }
.desktop-rig img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
.desktop-rig-tail { z-index: 1; transform-origin: 66.0% 71.3%; animation: rigTail 0.38s ease-in-out -0.08s infinite alternate; }
.desktop-rig-legl { z-index: 2; transform-origin: 41.5% 73.2%; animation: rigKickL 0.48s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.desktop-rig-legr { z-index: 2; transform-origin: 57.2% 72.9%; animation: rigKickR 0.48s cubic-bezier(0.37, 0, 0.63, 1) infinite; }
.desktop-rig-body { z-index: 3; }
.pat-hand-svg {
  position: absolute;
  left: 50%;
  top: -14px;
  width: 28px;
  height: 22px;
  margin-left: -14px;
  transform-origin: 75% 80%;
  animation: patHandBob 0.48s ease-in-out infinite;
  pointer-events: none;
  z-index: 6;
}
.chibi-float { transform-origin: center bottom; animation: floatChibi 2.4s ease-in-out infinite; }
.pet-sprite {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  transform-origin: center bottom;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  transition: transform 0.14s ease-out;
}
.pet-sprite.pet-sprite-fallback {
  filter: drop-shadow(0 0 6px var(--pet-accent-ring, rgba(143, 162, 255, 0.35)));
}
.zzz-overlay {
  position: absolute;
  right: 12px;
  top: 8px;
  color: #38bdf8;
  font-weight: 800;
  font-size: 16px;
  animation: zzzFloat 2.4s ease-in-out infinite;
  pointer-events: none;
}
.heart-overlay {
  position: absolute;
  right: 14px;
  top: 10px;
  color: #fb7185;
  font-size: 20px;
  animation: zzzFloat 1.5s ease-in-out infinite;
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

const STYLE_A_STOPGAP = {
  'compact.webp': 'reading.webp',
  'grab-nape.webp': 'grab-nape-squint.webp',
};

export function renderMainGeminiImg(status = 'idle', headpat = false, resolveSrc, peeking = false, hasSubagents = false, overrideSprite = '', extraOpts = {}) {
  let spriteFile = overrideSprite || MAIN_SPRITE_MAP[status] || 'idle.webp';
  if (extraOpts?.isDragging) spriteFile = 'grab-nape-squint.webp';
  else if (headpat) spriteFile = 'pat.webp';
  else if (peeking) spriteFile = 'edge_right_peek.webp';
  else if (!overrideSprite && status === 'celebrating' && hasSubagents) spriteFile = 'proud.webp';
  spriteFile = STYLE_A_STOPGAP[spriteFile] || spriteFile;

  let mirrorLeft = false;
  let resolvedUrl = resolveSrc(spriteFile);
  if (spriteFile === 'edge_left_peek.webp' && (!resolvedUrl || resolvedUrl === resolveSrc('idle.webp'))) {
    const rightUrl = resolveSrc('edge_right_peek.webp');
    if (rightUrl) {
      resolvedUrl = rightUrl;
      mirrorLeft = true;
    }
  } else if (spriteFile === 'mini.webp' && (!resolvedUrl || resolvedUrl === resolveSrc('idle.webp'))) {
    resolvedUrl = resolveSrc('reading.webp') || resolveSrc('idle.webp');
  }

  const animClass =
    extraOpts?.isDragging || spriteFile === 'grab-nape-squint.webp'
      ? 'gemini-nape-drag'
      : status === 'praising'
      ? 'gemini-praise'
      : status === 'stretch' || spriteFile === 'stretch.webp'
      ? 'gemini-stretch'
      : headpat || status === 'celebrating' || status === 'happy' || status === 'puffed' || status === 'coaxed' || spriteFile === 'happy.webp' || spriteFile === 'coaxed.webp' || spriteFile === 'celebrate-confetti.webp' || spriteFile === 'puffed.webp'
      ? 'gemini-celebrate'
      : status === 'sleeping'
      ? 'gemini-sleep'
      : status === 'loaf' || spriteFile === 'loaf.webp' || spriteFile === 'chibi/f19.webp'
      ? 'gemini-loaf'
      : status === 'float' || spriteFile === 'float.webp'
      ? 'gemini-float-zerog'
      : status === 'thinking' || status === 'planning' || spriteFile === 'thinking.webp'
      ? 'gemini-thinking'
      : status === 'writing' || status === 'coding' || status === 'working' || status === 'reading' || status === 'terminal' || status === 'searching' || status === 'browser' || status === 'delegating' || status === 'listening'
      ? 'gemini-focus'
      : 'gemini-float';

  const extra =
    status === 'sleeping'
      ? '<span class="zzz-overlay">Zzz</span>'
      : headpat
      ? '<span class="heart-overlay">♥</span>'
      : '';

  // Legacy 6-layer live-rig (live-expr-thinking/squint) permanently retired; mavatar WebGL2 handles live faces.
  const canUseLiveRig = false;

  if (canUseLiveRig) {
    const effPreset = (extraOpts?.isBlinking && livePreset.expr === 'idle')
      ? { ...livePreset, expr: 'blink' }
      : livePreset;
    return `<div class="${animClass}" style="position:relative;width:100%;height:100%">
    ${renderLiveRigHtml(effPreset, resolveSrc, { mirrorLeft, escHtml })}
    ${extra}
  </div>`;
  }

  return `<div class="${animClass}" style="position:relative;width:100%;height:100%">
    <img class="pet-sprite" data-sprite-file="${escHtml(spriteFile)}" src="${escHtml(resolvedUrl)}" style="${mirrorLeft ? 'transform:scaleX(-1)' : ''}" alt="Gemini 娘" />
    ${extra}
  </div>`;
}

export function renderChibiImg(status = 'thinking', idx = 0, resolveSrc, activeSkin = 'default') {
  void activeSkin;
  const isPraised = status === 'praised';
  const rawSprite = isPraised ? 'happy.webp' : (MAIN_SPRITE_MAP[status] || 'thinking.webp');
  const spriteFile = STYLE_A_STOPGAP[rawSprite] || rawSprite;
  const delay = (idx * 0.25).toFixed(2);
  const animClass = isPraised || status === 'celebrating' ? 'gemini-celebrate' : 'chibi-float';
  const patOverlay = isPraised
    ? '<svg class="pat-hand-svg" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg><span class="heart-overlay" style="right:0;top:-6px;font-size:14px">♥</span>'
    : '';
  return `<div class="${animClass}" style="position:relative;animation-delay:${delay}s;width:100%;height:100%">
    ${patOverlay}
    <img class="pet-sprite" src="${escHtml(resolveSrc(spriteFile))}" alt="Q版子代理" />
  </div>`;
}
