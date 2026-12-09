/**
 * Restrained BongoCat-style alternating paw pulse controller shared by Desktop & IDE Composer.
 *
 * v0.7.2 Unified Architecture (Plan A):
 *   - Drives independent Left / Right foreground paws on top of live `.mavatar` without moving
 *     the keyboard deck or shaking the character body.
 *   - Real keyboard sync (`notifyInput`): alternates left/right paw taps cleanly (3.5px press),
 *     then automatically settles to `rest` after 220ms of inactivity.
 *   - Autonomous AI coding (`syncCodingActive`): 2-4 crisp alternating taps (~115ms press),
 *     followed by `rest` and an enforced 1.2s - 2.4s thinking pause.
 */

export const BONGO_TIMING = Object.freeze({
  breathPeriodSec: 3.8,
  tapPressPx: 3.5,
  tapDurationMs: 115,
  restReturnMs: 220,
  userInputMinGapMs: 70,
  burstMinTaps: 2,
  burstMaxTaps: 4,
  tapStepMinMs: 135,
  tapStepMaxMs: 195,
  pauseMinMs: 1200,
  pauseMaxMs: 2400,
  sparkProbability: 0.45,
});

export function pickBurstTapCount(rng = Math.random) {
  const span = BONGO_TIMING.burstMaxTaps - BONGO_TIMING.burstMinTaps + 1;
  const r = Math.max(0, Math.min(0.999999, Number(rng()) || 0));
  return BONGO_TIMING.burstMinTaps + Math.floor(r * span);
}

export function pickThinkingPauseMs(rng = Math.random) {
  const r = Math.max(0, Math.min(1, Number(rng()) || 0));
  return Math.round(BONGO_TIMING.pauseMinMs + r * (BONGO_TIMING.pauseMaxMs - BONGO_TIMING.pauseMinMs));
}

export function pickTapStepMs(rng = Math.random) {
  const r = Math.max(0, Math.min(1, Number(rng()) || 0));
  return Math.round(BONGO_TIMING.tapStepMinMs + r * (BONGO_TIMING.tapStepMaxMs - BONGO_TIMING.tapStepMinMs));
}

export function triggerOneShotClass(el, className) {
  if (!el) return;
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

export function spawnKeyboardSpark(hostEl, {
  sparkClass = 'gp-prop-spark',
  hand = '',
  symbols = ['✦', '+'],
  rng = Math.random,
} = {}) {
  if (!hostEl || typeof document === 'undefined') return null;
  if (hostEl.querySelectorAll('.' + sparkClass).length >= 2) return null;
  const el = document.createElement('span');
  el.className = sparkClass;
  el.setAttribute('aria-hidden', 'true');
  const r1 = Number(rng()) || 0;
  const r2 = Number(rng()) || 0;
  const dx = Math.round((r1 - 0.5) * 12);
  const handBias = hand === 'left' ? -14 : hand === 'right' ? 14 : 0;
  const offsetX = Math.round(handBias + (r2 - 0.5) * 10);
  el.style.setProperty('--sp-dx', `${dx}px`);
  el.style.left = `calc(50% + ${offsetX}px)`;
  el.textContent = symbols[Math.floor((Number(rng()) || 0) * symbols.length) % symbols.length] || '✦';
  hostEl.appendChild(el);
  setTimeout(() => {
    try { el.remove(); } catch {}
  }, 850);
  return el;
}

export const BONGO_SHEET_FILENAME = 'typing-bongo-sheet.webp';
export const BONGO_FALLBACK_FILENAME = 'typing-bongo.webp';

function appendCacheBust(url, cacheBust) {
  const token = String(cacheBust || '').trim();
  if (!token || !url || /^data:/i.test(url)) return url;
  return `${url}${url.includes('?') ? '&' : '?'}v=${encodeURIComponent(token)}`;
}

/**
 * Derive the 2-frame horizontal spritesheet URL (1152x640) from a typing-bongo sprite URL or skin name.
 */
export function resolveBongoSheetUrl(spriteUrlOrSkin, { baseUrl = '/sprites', cacheBust = '' } = {}) {
  const raw = String(spriteUrlOrSkin || '').trim();
  if (!raw) return appendCacheBust(`${baseUrl}/${BONGO_SHEET_FILENAME}`, cacheBust);
  if (raw.includes(BONGO_SHEET_FILENAME)) return appendCacheBust(raw, cacheBust);
  if (raw.includes(BONGO_FALLBACK_FILENAME)) {
    return appendCacheBust(raw.replace(BONGO_FALLBACK_FILENAME, BONGO_SHEET_FILENAME), cacheBust);
  }
  if (/^(?:https?:|\/|data:)/i.test(raw)) return appendCacheBust(raw, cacheBust);
  const skin = raw.toLowerCase();
  const base = skin === 'default'
    ? `${baseUrl}/${BONGO_SHEET_FILENAME}`
    : `${baseUrl}/skins/${encodeURIComponent(skin)}/${BONGO_SHEET_FILENAME}`;
  return appendCacheBust(base, cacheBust);
}

export function resolveBongoFallbackUrl(skin = 'default', { baseUrl = '/sprites', cacheBust = '' } = {}) {
  const s = String(skin || 'default').trim().toLowerCase();
  const base = s === 'default'
    ? `${baseUrl}/${BONGO_FALLBACK_FILENAME}`
    : `${baseUrl}/skins/${encodeURIComponent(s)}/${BONGO_FALLBACK_FILENAME}`;
  return appendCacheBust(base, cacheBust);
}

/**
 * Zero-flicker, zero-idle-CPU 2-frame Bongo spritesheet renderer.
 * Uses a single decoded 1152x640 texture (`background-size: 200% 100%`) and toggles
 * `background-position` between `0% 0%` (Frame 0: left raised) and `100% 0%` (Frame 1: right raised).
 * Automatically falls back to the static 576x640 `typing-bongo.webp` when the sheet is not ready or unavailable.
 */
export function createBongoSheetController({
  baseUrl = '/sprites',
  cacheBust = '',
  imageFactory = () => (typeof Image !== 'undefined' ? new Image() : null),
  onReadyChange = null,
} = {}) {
  const readySheets = new Set();
  const failedSheets = new Set();
  const pendingSheets = new Map();
  let currentSkin = 'default';
  let currentFrame = 0; // 0 = Frame 0 (left paw raised), 1 = Frame 1 (right paw raised)
  let boundEl = null;

  function getSheetUrl(skin = currentSkin) {
    return resolveBongoSheetUrl(skin, { baseUrl, cacheBust });
  }

  function getFallbackUrl(skin = currentSkin) {
    return resolveBongoFallbackUrl(skin, { baseUrl, cacheBust });
  }

  function applyToElement(el = boundEl) {
    if (!el || !el.style) return false;
    const sheetUrl = getSheetUrl(currentSkin);
    const useSheet = readySheets.has(sheetUrl) && !failedSheets.has(sheetUrl);
    if (useSheet) {
      el.style.backgroundImage = `url("${sheetUrl}")`;
      el.style.backgroundSize = '200% 100%';
      el.style.backgroundRepeat = 'no-repeat';
      el.style.backgroundPosition = currentFrame === 1 ? '100% 0%' : '0% 0%';
      if (el.dataset) {
        el.dataset.bongoSheet = 'ready';
        el.dataset.bongoFrame = String(currentFrame);
      }
      return true;
    }
    const fbUrl = getFallbackUrl(currentSkin);
    el.style.backgroundImage = `url("${fbUrl}")`;
    el.style.backgroundSize = '100% 100%';
    el.style.backgroundRepeat = 'no-repeat';
    el.style.backgroundPosition = '0% 0%';
    if (el.dataset) {
      el.dataset.bongoSheet = failedSheets.has(sheetUrl) ? 'fallback' : 'loading';
      el.dataset.bongoFrame = '0';
    }
    return false;
  }

  function preload(skin = 'default') {
    const sheetUrl = getSheetUrl(skin);
    if (readySheets.has(sheetUrl)) return true;
    if (failedSheets.has(sheetUrl)) return false;
    if (pendingSheets.has(sheetUrl)) return false;
    const img = imageFactory();
    if (!img) return false;
    const markReady = () => {
      pendingSheets.delete(sheetUrl);
      readySheets.add(sheetUrl);
      if (boundEl) applyToElement(boundEl);
      if (typeof onReadyChange === 'function') onReadyChange(skin, true);
    };
    const markFailed = () => {
      pendingSheets.delete(sheetUrl);
      failedSheets.add(sheetUrl);
      if (boundEl) applyToElement(boundEl);
      if (typeof onReadyChange === 'function') onReadyChange(skin, false);
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(markReady, markReady);
      } else {
        markReady();
      }
    };
    img.onerror = markFailed;
    pendingSheets.set(sheetUrl, img);
    img.src = sheetUrl;
    return false;
  }

  function sync({ el = null, skin = 'default', staticFocus = false } = {}) {
    if (el) boundEl = el;
    currentSkin = String(skin || 'default').toLowerCase();
    preload(currentSkin);
    if (staticFocus) currentFrame = 0;
    return applyToElement(boundEl);
  }

  function setFrame(frame) {
    currentFrame = frame === 1 ? 1 : 0;
    applyToElement(boundEl);
    return currentFrame;
  }

  function tapForHand(hand) {
    // Alternate frames on every tap beat: 'left' -> Frame 1 (left paw down, right raised),
    // 'right' -> Frame 0 (right paw down, left raised).
    const next = hand === 'left' ? 1 : 0;
    return setFrame(next);
  }

  function rest() {
    return setFrame(0);
  }

  function getState() {
    const sheetUrl = getSheetUrl(currentSkin);
    return {
      skin: currentSkin,
      frame: currentFrame,
      sheetUrl,
      ready: readySheets.has(sheetUrl),
      failed: failedSheets.has(sheetUrl),
    };
  }

  return {
    preload,
    sync,
    setFrame,
    tapForHand,
    rest,
    getState,
  };
}

export function createBongoPulseController({
  onTap = () => {},
  onRest = null,
  onSpark = null,
  isActive = () => true,
  rng = Math.random,
  now = () => Date.now(),
  setTimer = (fn, ms) => setTimeout(fn, ms),
  clearTimer = (id) => clearTimeout(id),
} = {}) {
  let codingActive = false;
  let burstInFlight = false;
  let pauseUntilMs = 0;
  let lastUserTapMs = -Infinity;
  let nextHand = 'left';
  let resting = true;
  let stepTimer = null;
  let resumeTimer = null;
  let restTimer = null;

  function clearStepTimer() {
    if (stepTimer !== null) {
      clearTimer(stepTimer);
      stepTimer = null;
    }
  }

  function clearResumeTimer() {
    if (resumeTimer !== null) {
      clearTimer(resumeTimer);
      resumeTimer = null;
    }
  }

  function clearRestTimer() {
    if (restTimer !== null) {
      clearTimer(restTimer);
      restTimer = null;
    }
  }

  function scheduleRestReturn() {
    clearRestTimer();
    resting = false;
    restTimer = setTimer(() => {
      restTimer = null;
      resting = true;
      if (typeof onRest === 'function') onRest();
    }, BONGO_TIMING.restReturnMs);
  }

  function consumeHand() {
    const hand = nextHand;
    nextHand = hand === 'left' ? 'right' : 'left';
    return hand;
  }

  function scheduleNextAmbientBurst() {
    clearResumeTimer();
    if (!codingActive || !isActive()) return;
    const waitMs = Math.max(120, pauseUntilMs - now());
    resumeTimer = setTimer(() => {
      resumeTimer = null;
      if (codingActive && isActive()) {
        triggerBurst('ai');
      }
    }, waitMs);
  }

  function triggerBurst(source = 'ai') {
    if (!isActive() && source === 'ai') return false;
    const t = now();
    if (burstInFlight || t < pauseUntilMs) return false;

    burstInFlight = true;
    const totalTaps = pickBurstTapCount(rng);
    let tapIdx = 0;

    const fireNextTap = () => {
      stepTimer = null;
      if (!isActive() && source === 'ai') {
        burstInFlight = false;
        return;
      }
      tapIdx += 1;
      const hand = consumeHand();
      onTap(tapIdx, totalTaps, hand);
      if (tapIdx === 1 && typeof onSpark === 'function' && (Number(rng()) || 0) < BONGO_TIMING.sparkProbability) {
        onSpark(hand);
      }
      scheduleRestReturn();
      if (tapIdx < totalTaps) {
        stepTimer = setTimer(fireNextTap, pickTapStepMs(rng));
      } else {
        burstInFlight = false;
        pauseUntilMs = now() + pickThinkingPauseMs(rng);
        if (codingActive) {
          scheduleNextAmbientBurst();
        }
      }
    };

    fireNextTap();
    return true;
  }

  function notifyInput() {
    if (!isActive()) return false;
    const t = now();
    if (t - lastUserTapMs < BONGO_TIMING.userInputMinGapMs) return false;
    lastUserTapMs = t;

    // Cancel any ambient AI burst so real user typing owns the rhythm cleanly.
    clearStepTimer();
    burstInFlight = false;
    const hand = consumeHand();
    onTap(1, 1, hand);
    if (typeof onSpark === 'function' && (Number(rng()) || 0) < BONGO_TIMING.sparkProbability) {
      onSpark(hand);
    }
    scheduleRestReturn();

    // Defer next autonomous AI burst until after user pauses typing.
    pauseUntilMs = Math.max(pauseUntilMs, t + BONGO_TIMING.pauseMinMs);
    if (codingActive) {
      scheduleNextAmbientBurst();
    }
    return true;
  }

  function syncCodingActive(nextActive) {
    const active = Boolean(nextActive);
    if (active === codingActive) return;
    codingActive = active;
    if (!codingActive) {
      clearStepTimer();
      clearResumeTimer();
      clearRestTimer();
      burstInFlight = false;
      resting = true;
      if (typeof onRest === 'function') onRest();
      return;
    }
    const t = now();
    if (!burstInFlight && t >= pauseUntilMs) {
      triggerBurst('ai');
    } else if (!burstInFlight) {
      scheduleNextAmbientBurst();
    }
  }

  function stop() {
    codingActive = false;
    burstInFlight = false;
    resting = true;
    clearStepTimer();
    clearResumeTimer();
    clearRestTimer();
    if (typeof onRest === 'function') onRest();
  }

  function getDebugState() {
    return {
      codingActive,
      burstInFlight,
      resting,
      nextHand,
      pauseRemainingMs: Math.max(0, pauseUntilMs - now()),
    };
  }

  return {
    syncCodingActive,
    notifyInput,
    triggerBurst,
    stop,
    getDebugState,
  };
}
