/**
 * Shared Foreground Work Prop Overlay (v0.7.2 Plan A).
 *
 * Pure vector SVG + CSS overlay mounted directly in front of live `.mavatar` on both
 * Windows Desktop (`desktop.js`) and IDE Composer (`composer/index.js`):
 *   - `coding`: pixel-locked minimalist laptop/keyboard deck (zero rotation/sway),
 *     skin-adaptive upward screen bounce glow, and independent Left/Right paws driven
 *     by `bongo-typing.js` (real `inputPulse` alternating taps + AI autonomous bursts).
 *   - `reading`: subtle skin-adaptive translucent scanning light-bar at bottom edge.
 *   - `grab_nape` / dragging: instant same-frame hide (`.is-instant-hide`, zero ghosting).
 */

import { triggerOneShotClass, spawnKeyboardSpark } from './bongo-typing.js';

export const WORK_PROP_SKIN_THEMES = Object.freeze({
  default: Object.freeze({
    accent: '#8FA2FF',
    accent2: '#F2D07A',
    glow: 'rgba(143, 162, 255, 0.34)',
    glowSoft: 'rgba(242, 208, 122, 0.16)',
    cuff: '#37477A',
    cuffTrim: '#F2D07A',
    paw: '#FFF0E8',
    pawShade: '#F0D5C8',
    deckTop: '#242A3E',
    deckBase: '#141826',
  }),
  sakura: Object.freeze({
    accent: '#FF9EBB',
    accent2: '#FFD9E8',
    glow: 'rgba(255, 158, 187, 0.36)',
    glowSoft: 'rgba(255, 217, 232, 0.18)',
    cuff: '#7C3854',
    cuffTrim: '#FFD1E3',
    paw: '#FFF2EE',
    pawShade: '#F2D5D4',
    deckTop: '#30222E',
    deckBase: '#1B131C',
  }),
  cyber: Object.freeze({
    accent: '#5EEAD4',
    accent2: '#38BDF8',
    glow: 'rgba(94, 234, 212, 0.35)',
    glowSoft: 'rgba(56, 189, 248, 0.18)',
    cuff: '#15434E',
    cuffTrim: '#5EEAD4',
    paw: '#FFF1EC',
    pawShade: '#E9D5D0',
    deckTop: '#162834',
    deckBase: '#0C1720',
  }),
  moonlight: Object.freeze({
    accent: '#E2E8F0',
    accent2: '#E8C987',
    glow: 'rgba(226, 232, 240, 0.34)',
    glowSoft: 'rgba(232, 201, 135, 0.18)',
    cuff: '#475066',
    cuffTrim: '#E8C987',
    paw: '#FFF3EE',
    pawShade: '#EBD9D3',
    deckTop: '#272B36',
    deckBase: '#161922',
  }),
});

export function getWorkPropTheme(skinId) {
  const key = String(skinId || 'default').toLowerCase();
  return WORK_PROP_SKIN_THEMES[key] || WORK_PROP_SKIN_THEMES.default;
}

export function resolveWorkPropMode(status, {
  isDragging = false,
  isTyping = false,
  isPeeking = false,
  isWalking = false,
  headpat = false,
} = {}) {
  if (isDragging || isPeeking || isWalking || headpat) return 'none';
  if (isTyping) return 'coding';
  const st = String(status || 'idle').toLowerCase();
  if (st === 'writing' || st === 'coding' || st === 'working') return 'coding';
  if (st === 'reading' || st === 'searching' || st === 'browser') return 'reading';
  if (st === 'thinking' || st === 'planning') return 'thinking';
  return 'none';
}

export const WORK_PROP_CSS = `
@keyframes gpPawTapDown {
  0% { transform: translate3d(0, 0, 0); }
  36% { transform: translate3d(0, var(--paw-press, 3.5px), 0); }
  100% { transform: translate3d(0, 0, 0); }
}
@keyframes gpPropGlowPulse {
  0%, 100% { opacity: 0.72; }
  50% { opacity: 1; }
}
@keyframes gpPropSparkFloat {
  0% { opacity: 0; transform: translate3d(0px, 2px, 0) scale(0.68); }
  30% { opacity: 0.85; transform: translate3d(var(--sp-dx, 2px), -5px, 0) scale(1); }
  100% { opacity: 0; transform: translate3d(var(--sp-dx, 4px), -14px, 0) scale(0.75); }
}
@keyframes gpPropReadScan {
  0% { transform: translateX(-65%); opacity: 0.35; }
  45% { opacity: 0.95; }
  80% { transform: translateX(165%); opacity: 0.85; }
  100% { transform: translateX(-65%); opacity: 0.25; }
}
@keyframes gpThinkBubbleFloat {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -2px, 0); }
}
@keyframes gpThinkDotPulse {
  0%, 80%, 100% { opacity: 0.32; transform: scale(0.8); }
  40% { opacity: 1; transform: scale(1.1); }
}
.gp-work-prop {
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 132px;
  height: 54px;
  transform: translate3d(-50%, 6px, 0);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 4;
  --paw-press: 3.5px;
  transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 200ms;
}
.gp-work-prop[data-surface="composer"] {
  width: 66px;
  height: 28px;
  bottom: -1px;
  --paw-press: 2.6px;
}
.gp-work-prop.is-visible {
  opacity: 1;
  visibility: visible;
  transform: translate3d(-50%, 0, 0);
  transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s;
}
.gp-work-prop.is-instant-hide {
  transition: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
  transform: translate3d(-50%, 0, 0) !important;
}
.gp-work-prop .gp-prop-coding,
.gp-work-prop .gp-prop-reading,
.gp-work-prop .gp-prop-thinking {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 180ms ease;
}
.gp-work-prop[data-mode="coding"] .gp-prop-coding {
  opacity: 1;
}
.gp-work-prop[data-mode="reading"] .gp-prop-reading {
  opacity: 1;
}
.gp-work-prop[data-mode="thinking"] {
  left: auto;
  right: -4px;
  top: 2px;
  bottom: auto;
  width: 44px;
  height: 34px;
  transform: translate3d(0, 4px, 0);
}
.gp-work-prop[data-mode="thinking"].is-visible {
  transform: translate3d(0, 0, 0);
}
.gp-work-prop[data-mode="thinking"].is-instant-hide {
  transform: translate3d(0, 0, 0) !important;
}
.gp-work-prop[data-surface="composer"][data-mode="thinking"] {
  left: auto;
  right: -12px;
  top: -4px;
  bottom: auto;
  width: 28px;
  height: 22px;
}
.gp-work-prop[data-mode="thinking"] .gp-prop-thinking {
  opacity: 1;
}
.gp-work-prop .gp-think-cloud {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: rgba(20, 24, 38, 0.78);
  border: 1px solid var(--prop-glow, rgba(143, 162, 255, 0.42));
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28), 0 0 8px var(--prop-glow-soft, rgba(143, 162, 255, 0.22));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  animation: gpThinkBubbleFloat 3.6s ease-in-out infinite;
}
.gp-work-prop[data-surface="composer"] .gp-think-cloud {
  width: 24px;
  height: 14px;
  gap: 2.5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3), 0 0 5px var(--prop-glow-soft, rgba(143, 162, 255, 0.2));
}
.gp-work-prop .gp-think-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--prop-accent, #8FA2FF);
  animation: gpThinkDotPulse 1.5s ease-in-out infinite;
}
.gp-work-prop[data-surface="composer"] .gp-think-dot {
  width: 2.6px;
  height: 2.6px;
}
.gp-work-prop .gp-think-dot:nth-child(2) { animation-delay: 0.22s; }
.gp-work-prop .gp-think-dot:nth-child(3) { animation-delay: 0.44s; }
.gp-work-prop .gp-think-pearl {
  position: absolute;
  border-radius: 50%;
  background: rgba(20, 24, 38, 0.78);
  border: 1px solid var(--prop-glow, rgba(143, 162, 255, 0.42));
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}
.gp-work-prop .gp-think-pearl-1 {
  width: 6px;
  height: 6px;
  left: 5px;
  bottom: 7px;
}
.gp-work-prop .gp-think-pearl-2 {
  width: 3.5px;
  height: 3.5px;
  left: 1px;
  bottom: 2px;
}
.gp-work-prop[data-surface="composer"] .gp-think-pearl-1 {
  width: 4px;
  height: 4px;
  left: 2px;
  bottom: 4px;
}
.gp-work-prop[data-surface="composer"] .gp-think-pearl-2 {
  width: 2.5px;
  height: 2.5px;
  left: -1px;
  bottom: 1px;
}
.gp-work-prop[data-static="1"] .gp-think-cloud,
.gp-work-prop[data-static="1"] .gp-think-dot {
  animation: none !important;
  opacity: 0.88;
}
.gp-work-prop .gp-prop-glow {
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: 14px;
  height: 28px;
  border-radius: 50% 50% 10px 10px;
  background: radial-gradient(ellipse at 50% 100%, var(--prop-glow, rgba(143, 162, 255, 0.34)) 0%, var(--prop-glow-soft, rgba(242, 208, 122, 0.14)) 55%, rgba(0, 0, 0, 0) 78%);
  filter: blur(4px);
  animation: gpPropGlowPulse 3.4s ease-in-out infinite;
}
.gp-work-prop[data-surface="composer"] .gp-prop-glow {
  bottom: 7px;
  height: 15px;
  filter: blur(2.5px);
}
.gp-work-prop .gp-prop-svg {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.gp-work-prop .gp-paw {
  transform: translate3d(0, 0, 0);
  transform-box: fill-box;
  transform-origin: center bottom;
}
.gp-work-prop .gp-paw.is-tap {
  animation: gpPawTapDown 115ms cubic-bezier(0.22, 1, 0.36, 1) 1;
}
.gp-work-prop[data-static="1"] .gp-paw.is-tap {
  animation: none !important;
}
.gp-work-prop .gp-prop-sparks {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
}
.gp-work-prop .gp-prop-spark {
  position: absolute;
  bottom: 26px;
  font-size: 10px;
  line-height: 1;
  color: var(--prop-accent, #8FA2FF);
  text-shadow: 0 0 6px var(--prop-glow, rgba(143, 162, 255, 0.45));
  pointer-events: none;
  animation: gpPropSparkFloat 820ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
.gp-work-prop[data-surface="composer"] .gp-prop-spark {
  bottom: 14px;
  font-size: 8px;
}
.gp-work-prop .gp-read-bar {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 78%;
  height: 10px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: rgba(16, 20, 32, 0.72);
  border: 1px solid var(--prop-glow, rgba(143, 162, 255, 0.38));
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.28), 0 0 10px var(--prop-glow-soft, rgba(143, 162, 255, 0.2));
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 0 6px;
  gap: 4px;
}
.gp-work-prop[data-surface="composer"] .gp-read-bar {
  bottom: 2px;
  height: 6px;
  padding: 0 3px;
  gap: 2px;
}
.gp-work-prop .gp-read-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  flex: 0 0 auto;
  background: var(--prop-accent, #8FA2FF);
  box-shadow: 0 0 5px var(--prop-accent, #8FA2FF);
}
.gp-work-prop[data-surface="composer"] .gp-read-dot {
  width: 2.5px;
  height: 2.5px;
}
.gp-work-prop .gp-read-track {
  position: relative;
  flex: 1 1 auto;
  height: 2px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.gp-work-prop .gp-read-beam {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 38%;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent 0%, var(--prop-accent, #8FA2FF) 55%, var(--prop-accent2, #F2D07A) 100%);
  animation: gpPropReadScan 3.4s ease-in-out infinite;
}
.gp-work-prop[data-static="1"] .gp-read-beam {
  animation: none !important;
  transform: translateX(60%);
  opacity: 0.7;
}
`;

const CODING_SVG_MARKUP = `
<svg class="gp-prop-svg" viewBox="0 0 140 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Minimalist pixel-locked laptop/keyboard deck (zero rotation, bottom-anchored) -->
  <g class="gp-prop-deck">
    <ellipse cx="70" cy="51.5" rx="56" ry="2.5" fill="rgba(0,0,0,0.34)" />
    <!-- Rear low-profile holographic screen edge -->
    <path d="M26 24C26 21.8 27.8 20 30 20H110C112.2 20 114 21.8 114 24L117 37H23L26 24Z" fill="var(--prop-deck-top, #242A3E)" fill-opacity="0.88" stroke="var(--prop-accent, #8FA2FF)" stroke-opacity="0.48" stroke-width="1.1"/>
    <!-- Subtle inner screen light bar -->
    <rect x="33" y="23.5" width="74" height="10" rx="2.5" fill="var(--prop-accent, #8FA2FF)" fill-opacity="0.16"/>
    <rect x="38" y="26.5" width="24" height="1.8" rx="0.9" fill="var(--prop-accent, #8FA2FF)" fill-opacity="0.72"/>
    <rect x="66" y="26.5" width="16" height="1.8" rx="0.9" fill="var(--prop-accent2, #F2D07A)" fill-opacity="0.62"/>
    <rect x="38" y="30" width="38" height="1.6" rx="0.8" fill="#FFFFFF" fill-opacity="0.34"/>
    <!-- Keyboard deck slab -->
    <path d="M16 37H124C126.2 37 128 38.8 128 41V46.5C128 48.7 126.2 50.5 124 50.5H16C13.8 50.5 12 48.7 12 46.5V41C12 38.8 13.8 37 16 37Z" fill="var(--prop-deck-base, #141826)" stroke="var(--prop-accent, #8FA2FF)" stroke-opacity="0.52" stroke-width="1.15"/>
    <!-- Top bevel highlight -->
    <line x1="18" y1="38.2" x2="122" y2="38.2" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="0.9"/>
    <!-- Crisp minimal keycap rows -->
    <g fill="#FFFFFF" fill-opacity="0.20">
      <rect x="21" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="32" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="43" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="54" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="65" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="76" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="87" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="98" y="40.5" width="9" height="2.6" rx="1"/>
      <rect x="109" y="40.5" width="10" height="2.6" rx="1"/>
      <rect x="24" y="44.6" width="11" height="2.6" rx="1"/>
      <rect x="37" y="44.6" width="11" height="2.6" rx="1"/>
      <rect x="50" y="44.6" width="40" height="2.6" rx="1.1" fill="var(--prop-accent, #8FA2FF)" fill-opacity="0.34"/>
      <rect x="92" y="44.6" width="11" height="2.6" rx="1"/>
      <rect x="105" y="44.6" width="11" height="2.6" rx="1"/>
    </g>
    <!-- Status LED -->
    <circle cx="121.5" cy="48.1" r="1.35" fill="var(--prop-accent, #8FA2FF)"/>
  </g>

  <!-- Independent Left Paw (taps locally without moving deck or character) -->
  <g class="gp-paw gp-paw-l" data-paw="left">
    <path d="M31 28.5C31 25.4 33.8 23.2 37.2 23.6L46.4 24.8C49.5 25.2 51.6 28 51.1 31.1L50.5 34.4C50 37.3 47.4 39.3 44.5 39.2H36.6C33.4 39.2 31 36.6 31 33.4V28.5Z" fill="var(--prop-cuff, #37477A)" stroke="var(--prop-cuff-trim, #F2D07A)" stroke-width="1.2"/>
    <ellipse cx="42.5" cy="36.6" rx="8.6" ry="5.6" fill="var(--prop-paw, #FFF0E8)" stroke="var(--prop-paw-shade, #F0D5C8)" stroke-width="1.1"/>
    <circle cx="38.2" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="42.5" cy="38.1" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="46.8" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
  </g>

  <!-- Independent Right Paw (taps locally without moving deck or character) -->
  <g class="gp-paw gp-paw-r" data-paw="right">
    <path d="M109 28.5C109 25.4 106.2 23.2 102.8 23.6L93.6 24.8C90.5 25.2 88.4 28 88.9 31.1L89.5 34.4C90 37.3 92.6 39.3 95.5 39.2H103.4C106.6 39.2 109 36.6 109 33.4V28.5Z" fill="var(--prop-cuff, #37477A)" stroke="var(--prop-cuff-trim, #F2D07A)" stroke-width="1.2"/>
    <ellipse cx="97.5" cy="36.6" rx="8.6" ry="5.6" fill="var(--prop-paw, #FFF0E8)" stroke="var(--prop-paw-shade, #F0D5C8)" stroke-width="1.1"/>
    <circle cx="93.2" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="97.5" cy="38.1" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
    <circle cx="101.8" cy="37.4" r="1.4" fill="var(--prop-paw-shade, #F0D5C8)" fill-opacity="0.72"/>
  </g>
</svg>
`;

export function createWorkPropOverlay({ surface = 'desktop' } = {}) {
  const el = document.createElement('div');
  el.className = 'gp-work-prop';
  el.setAttribute('data-surface', surface === 'composer' ? 'composer' : 'desktop');
  el.setAttribute('data-mode', 'none');
  el.setAttribute('data-skin', 'default');
  el.setAttribute('data-static', '0');
  el.setAttribute('data-rest', '1');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="gp-prop-coding">
      <div class="gp-prop-glow"></div>
      ${CODING_SVG_MARKUP}
      <div class="gp-prop-sparks"></div>
    </div>
    <div class="gp-prop-reading">
      <div class="gp-read-bar">
        <span class="gp-read-dot"></span>
        <span class="gp-read-track"><span class="gp-read-beam"></span></span>
      </div>
    </div>
    <div class="gp-prop-thinking">
      <div class="gp-think-cloud">
        <span class="gp-think-dot"></span>
        <span class="gp-think-dot"></span>
        <span class="gp-think-dot"></span>
      </div>
      <span class="gp-think-pearl gp-think-pearl-1"></span>
      <span class="gp-think-pearl gp-think-pearl-2"></span>
    </div>
  `;

  const pawLeft = el.querySelector('.gp-paw-l');
  const pawRight = el.querySelector('.gp-paw-r');
  const sparksHost = el.querySelector('.gp-prop-sparks');

  let curMode = 'none';
  let curSkin = '';
  let curStatic = false;
  let curInstantHide = false;

  function applySkin(skinId) {
    const sk = String(skinId || 'default').toLowerCase();
    if (sk === curSkin) return;
    curSkin = sk;
    el.setAttribute('data-skin', sk);
    const theme = getWorkPropTheme(sk);
    el.style.setProperty('--prop-accent', theme.accent);
    el.style.setProperty('--prop-accent2', theme.accent2);
    el.style.setProperty('--prop-glow', theme.glow);
    el.style.setProperty('--prop-glow-soft', theme.glowSoft);
    el.style.setProperty('--prop-cuff', theme.cuff);
    el.style.setProperty('--prop-cuff-trim', theme.cuffTrim);
    el.style.setProperty('--prop-paw', theme.paw);
    el.style.setProperty('--prop-paw-shade', theme.pawShade);
    el.style.setProperty('--prop-deck-top', theme.deckTop);
    el.style.setProperty('--prop-deck-base', theme.deckBase);
  }

  function setRest() {
    el.setAttribute('data-rest', '1');
    if (pawLeft) pawLeft.classList.remove('is-tap');
    if (pawRight) pawRight.classList.remove('is-tap');
  }

  function tapPaw(hand = 'left') {
    if (curMode !== 'coding' || curInstantHide || curStatic) return false;
    el.setAttribute('data-rest', '0');
    const target = hand === 'right' ? pawRight : pawLeft;
    const other = hand === 'right' ? pawLeft : pawRight;
    if (other) other.classList.remove('is-tap');
    if (target) triggerOneShotClass(target, 'is-tap');
    return true;
  }

  function spawnSpark(hand = '') {
    if (curMode !== 'coding' || curInstantHide || curStatic || !sparksHost) return null;
    return spawnKeyboardSpark(sparksHost, { sparkClass: 'gp-prop-spark', hand });
  }

  function update({
    mode = 'none',
    skin = 'default',
    instantHide = false,
    staticFocus = false,
  } = {}) {
    applySkin(skin);
    const nextStatic = Boolean(staticFocus);
    if (nextStatic !== curStatic) {
      curStatic = nextStatic;
      el.setAttribute('data-static', curStatic ? '1' : '0');
      if (curStatic) setRest();
    }

    const nextInstant = Boolean(instantHide);
    const effectiveMode = nextInstant ? 'none' : (mode === 'coding' || mode === 'reading' || mode === 'thinking' ? mode : 'none');

    if (nextInstant) {
      curInstantHide = true;
      curMode = 'none';
      el.classList.add('is-instant-hide');
      el.classList.remove('is-visible');
      el.setAttribute('data-mode', 'none');
      setRest();
      return;
    }

    if (curInstantHide) {
      curInstantHide = false;
      el.classList.remove('is-instant-hide');
    }

    if (effectiveMode === 'none') {
      curMode = 'none';
      el.classList.remove('is-visible');
      el.setAttribute('data-mode', 'none');
      setRest();
      return;
    }

    curMode = effectiveMode;
    el.setAttribute('data-mode', effectiveMode);
    el.classList.add('is-visible');
  }

  function getState() {
    return {
      mode: curMode,
      skin: curSkin || 'default',
      staticFocus: curStatic,
      instantHide: curInstantHide,
      visible: el.classList.contains('is-visible') && !el.classList.contains('is-instant-hide'),
      resting: el.getAttribute('data-rest') === '1',
    };
  }

  applySkin('default');

  return {
    el,
    update,
    tapPaw,
    setRest,
    spawnSpark,
    getState,
  };
}
