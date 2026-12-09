/**
 * Skin-adaptive pure-SVG head accessory overlay shared by Desktop & IDE Composer.
 *
 * Inspired by Hakimi-Desktop-Pet's normalized brim-anchor accessory architecture:
 *   - 5 switchable head accessories (`sleepcap`, `crown`, `beret`, `bow`, `sprout`) + `auto` + `off`
 *   - `auto` wears `sleepcap` automatically during late-night hours (23:00-05:59) or sleep/tired states
 *   - Skin-adaptive palettes (`default`, `sakura`, `cyber`, `moonlight`)
 *   - Zero persistent timers / zero idle rAF; same-frame `.is-instant-hide` during `grab_nape` / drag
 */

export const HEAD_ACCESSORY_OPTIONS = Object.freeze([
  { id: 'auto', label: '自动', title: '深夜或打盹时自动戴星月小睡帽' },
  { id: 'sleepcap', label: '睡帽', title: '常戴星月小睡帽' },
  { id: 'crown', label: '皇冠', title: '常戴星芒小皇冠' },
  { id: 'beret', label: '贝雷帽', title: '常戴星夜画家贝雷帽' },
  { id: 'bow', label: '蝴蝶结', title: '常戴星芒蝴蝶结' },
  { id: 'sprout', label: '小芽芽', title: '常戴星芒小芽芽' },
  { id: 'off', label: '关', title: '关闭头顶配饰' },
]);

export const HEAD_ACCESSORY_IDS = Object.freeze(HEAD_ACCESSORY_OPTIONS.map((o) => o.id));
export const RENDERABLE_ACCESSORY_IDS = Object.freeze(['sleepcap', 'crown', 'beret', 'bow', 'sprout']);

/**
 * Normalized placement specs (brim/base anchored to head crown, with headroom margin
 * so tall accessories never clip against the top edge of the pet container).
 */
export const HEAD_ACCESSORY_SPECS = Object.freeze({
  sleepcap: Object.freeze({ desktopW: 64, desktopH: 40, desktopTop: -4, desktopLeftPct: 50, composerW: 34, composerH: 22, composerTop: -5, composerLeftPct: 50, tiltDeg: -6 }),
  crown:    Object.freeze({ desktopW: 44, desktopH: 30, desktopTop: -2, desktopLeftPct: 50, composerW: 24, composerH: 17, composerTop: -4, composerLeftPct: 50, tiltDeg: 0 }),
  beret:    Object.freeze({ desktopW: 62, desktopH: 34, desktopTop: -2, desktopLeftPct: 51, composerW: 33, composerH: 19, composerTop: -4, composerLeftPct: 51, tiltDeg: -5 }),
  bow:      Object.freeze({ desktopW: 50, desktopH: 28, desktopTop: 0,  desktopLeftPct: 50, composerW: 27, composerH: 15, composerTop: -2, composerLeftPct: 50, tiltDeg: 2 }),
  sprout:   Object.freeze({ desktopW: 36, desktopH: 34, desktopTop: -6, desktopLeftPct: 50, composerW: 20, composerH: 19, composerTop: -6, composerLeftPct: 50, tiltDeg: 0 }),
});

export const HEAD_ACCESSORY_SKIN_THEMES = Object.freeze({
  default: Object.freeze({
    primary: '#7c6cf6',
    secondary: '#c084fc',
    trim: '#f5f0ff',
    gold: '#fbbf24',
    stroke: '#2e1f4d',
    glow: 'rgba(167, 139, 250, 0.55)',
  }),
  sakura: Object.freeze({
    primary: '#f472b6',
    secondary: '#fda4af',
    trim: '#fff5f8',
    gold: '#fcd34d',
    stroke: '#5b1e39',
    glow: 'rgba(244, 114, 182, 0.55)',
  }),
  cyber: Object.freeze({
    primary: '#0ea5e9',
    secondary: '#38bdf8',
    trim: '#e0f7ff',
    gold: '#67e8f9',
    stroke: '#0f2b3d',
    glow: 'rgba(56, 189, 248, 0.60)',
  }),
  moonlight: Object.freeze({
    primary: '#cbd5e1',
    secondary: '#e2e8f0',
    trim: '#ffffff',
    gold: '#93c5fd',
    stroke: '#334155',
    glow: 'rgba(191, 219, 254, 0.58)',
  }),
});

const SLEEP_LIKE_STATUSES = new Set(['sleeping', 'tired', 'yawn', 'drowsy', 'pomodoro_tea']);

export function normalizeHeadAccessory(value) {
  const key = String(value || 'auto').trim().toLowerCase();
  return HEAD_ACCESSORY_IDS.includes(key) ? key : 'auto';
}

export function resolveHeadAccessory(setting, { status = 'idle', hour = null } = {}) {
  const mode = normalizeHeadAccessory(setting);
  if (mode === 'off') return '';
  if (RENDERABLE_ACCESSORY_IDS.includes(mode)) return mode;
  // mode === 'auto': wear sleepcap during sleep/tired states or late-night hours (23:00-05:59)
  const st = String(status || '').trim().toLowerCase();
  if (SLEEP_LIKE_STATUSES.has(st)) return 'sleepcap';
  const h = Number.isFinite(hour) ? hour : new Date().getHours();
  if (h >= 23 || h < 6) return 'sleepcap';
  return '';
}

export function getHeadAccessoryTheme(skin) {
  const key = String(skin || 'default').toLowerCase();
  return HEAD_ACCESSORY_SKIN_THEMES[key] || HEAD_ACCESSORY_SKIN_THEMES.default;
}

function buildAccessorySvg(kind) {
  if (kind === 'sleepcap') {
    return (
      '<svg viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M16 36 C18 14, 42 6, 60 12 C67 14, 71 21, 70 28 C64 24, 58 22, 52 24 C50 30, 48 34, 46 36 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M24 22 C33 14, 48 13, 58 17" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>' +
        '<rect x="11" y="33" width="44" height="10" rx="5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/>' +
        '<circle cx="71" cy="29" r="5.5" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2"/>' +
        '<path d="M35 17 L36.6 20.4 L40 22 L36.6 23.6 L35 27 L33.4 23.6 L30 22 L33.4 20.4 Z" fill="var(--ha-gold)"/>' +
      '</svg>'
    );
  }
  if (kind === 'crown') {
    return (
      '<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M10 34 L7 14 L21 23 L32 8 L43 23 L57 14 L54 34 Z" fill="var(--ha-gold)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<rect x="10" y="32" width="44" height="7" rx="3.2" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.2"/>' +
        '<circle cx="7" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/>' +
        '<circle cx="32" cy="6.5" r="3" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/>' +
        '<circle cx="57" cy="12" r="2.6" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="1.6"/>' +
        '<path d="M32 19 L34.6 24 L32 29 L29.4 24 Z" fill="var(--ha-secondary)" stroke="var(--ha-stroke)" stroke-width="1.4"/>' +
      '</svg>'
    );
  }
  if (kind === 'beret') {
    return (
      '<svg viewBox="0 0 80 44" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M39 7 C39 3, 44 3, 45 7" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M12 29 C8 16, 25 8, 44 9 C64 10, 74 19, 68 29 C61 36, 22 37, 12 29 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M19 20 C29 13, 49 12, 60 18" stroke="var(--ha-secondary)" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>' +
        '<path d="M16 30 C27 35, 52 35, 64 29" stroke="var(--ha-trim)" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M55 20 L56.4 22.8 L59.2 24.2 L56.4 25.6 L55 28.4 L53.6 25.6 L50.8 24.2 L53.6 22.8 Z" fill="var(--ha-gold)"/>' +
      '</svg>'
    );
  }
  if (kind === 'bow') {
    return (
      '<svg viewBox="0 0 72 40" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M34 20 L12 9 C7 13, 7 27, 12 31 L34 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M38 20 L60 9 C65 13, 65 27, 60 31 L38 22 Z" fill="var(--ha-primary)" stroke="var(--ha-stroke)" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M16 16 L28 20 L16 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M56 16 L44 20 L56 24" stroke="var(--ha-secondary)" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="30" y="14" width="12" height="12" rx="4" fill="var(--ha-trim)" stroke="var(--ha-stroke)" stroke-width="2.2"/>' +
        '<path d="M36 16 L37.3 18.7 L40 20 L37.3 21.3 L36 24 L34.7 21.3 L32 20 L34.7 18.7 Z" fill="var(--ha-gold)"/>' +
      '</svg>'
    );
  }
  // sprout
  return (
    '<svg viewBox="0 0 56 52" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M28 46 C28 35, 28 26, 29 19" stroke="#2e5a36" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M28 24 C17 23, 10 16, 11 8 C20 8, 27 14, 28 24 Z" fill="#6ee7b7" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M29 22 C39 21, 46 14, 46 6 C37 6, 30 12, 29 22 Z" fill="#34d399" stroke="#1e4631" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M28 6 L29.4 9 L32.4 10.4 L29.4 11.8 L28 14.8 L26.6 11.8 L23.6 10.4 L26.6 9 Z" fill="var(--ha-gold)"/>' +
    '</svg>'
  );
}

export const HEAD_ACCESSORY_CSS = `
.gp-head-acc {
  position: absolute;
  left: 50%;
  top: -2px;
  z-index: 5;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translate3d(-50%, 4px, 0) scale(0.92);
  transform-origin: center bottom;
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s ease;
  filter: drop-shadow(0 2px 6px var(--ha-glow, rgba(167, 139, 250, 0.45)));
}
.gp-head-acc.is-visible {
  opacity: 1;
  visibility: visible;
  transform: translate3d(-50%, 0, 0) rotate(var(--ha-tilt, 0deg)) scale(1);
  animation: gpHeadAccFloat 3.8s ease-in-out infinite;
}
.gp-head-acc.is-instant-hide {
  transition: none !important;
  animation: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
}
.gp-head-acc svg {
  display: block;
  width: 100%;
  height: 100%;
}
@keyframes gpHeadAccFloat {
  0%, 100% { transform: translate3d(-50%, 0px, 0) rotate(var(--ha-tilt, 0deg)); }
  50% { transform: translate3d(-50%, -1.6px, 0) rotate(calc(var(--ha-tilt, 0deg) + 1.2deg)); }
}
`;

export function createHeadAccessoryOverlay({ surface = 'desktop' } = {}) {
  const isComposer = surface === 'composer';
  const el = document.createElement('div');
  el.className = 'gp-head-acc';
  el.setAttribute('aria-hidden', 'true');
  el.dataset.surface = isComposer ? 'composer' : 'desktop';
  el.dataset.accessory = '';
  el.dataset.skin = 'default';

  let currentAcc = '';
  let currentSkin = '';
  let currentVisible = false;

  function applyTheme(skin) {
    const key = String(skin || 'default').toLowerCase();
    if (key === currentSkin) return;
    currentSkin = key;
    const t = getHeadAccessoryTheme(key);
    el.dataset.skin = key;
    el.style.setProperty('--ha-primary', t.primary);
    el.style.setProperty('--ha-secondary', t.secondary);
    el.style.setProperty('--ha-trim', t.trim);
    el.style.setProperty('--ha-gold', t.gold);
    el.style.setProperty('--ha-stroke', t.stroke);
    el.style.setProperty('--ha-glow', t.glow);
  }

  function applyAccessory(accId) {
    if (accId === currentAcc) return;
    currentAcc = accId;
    el.dataset.accessory = accId;
    if (!accId) {
      el.innerHTML = '';
      return;
    }
    const spec = HEAD_ACCESSORY_SPECS[accId] || HEAD_ACCESSORY_SPECS.sleepcap;
    const w = isComposer ? spec.composerW : spec.desktopW;
    const h = isComposer ? spec.composerH : spec.desktopH;
    const top = isComposer ? spec.composerTop : spec.desktopTop;
    const leftPct = isComposer ? spec.composerLeftPct : spec.desktopLeftPct;
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.top = `${top}px`;
    el.style.left = `${leftPct}%`;
    el.style.setProperty('--ha-tilt', `${spec.tiltDeg || 0}deg`);
    el.innerHTML = buildAccessorySvg(accId);
  }

  function update({ setting = 'auto', status = 'idle', skin = 'default', instantHide = false, hour = null } = {}) {
    applyTheme(skin);
    const resolved = instantHide ? '' : resolveHeadAccessory(setting, { status, hour });
    if (instantHide) {
      el.classList.add('is-instant-hide');
      el.classList.remove('is-visible');
      currentVisible = false;
      return '';
    }
    el.classList.remove('is-instant-hide');
    if (resolved) {
      applyAccessory(resolved);
      if (!currentVisible) {
        el.classList.add('is-visible');
        currentVisible = true;
      }
    } else {
      el.classList.remove('is-visible');
      currentVisible = false;
    }
    return resolved;
  }

  applyTheme('default');

  return {
    el,
    update,
    getState() {
      return {
        accessory: currentAcc,
        skin: currentSkin,
        visible: currentVisible,
        instantHide: el.classList.contains('is-instant-hide'),
      };
    },
  };
}
