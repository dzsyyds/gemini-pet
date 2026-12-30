import {
  STATUS_LABELS,
  MAIN_SPRITE_MAP,
  renderMainGeminiImg,
  renderChibiImg,
  escHtml,
} from './avatar.js';
import { createSoundSynth } from './sound.js';
import { applySkinTokens } from './skin-tokens.js';
import { stripSparkle } from './shared/status-model.js';
import { createTurnCelebrationController } from './shared/reaction-extractor.js';
import { NAPE_MOTION_CONFIG, createNapePendulumSolver } from './shared/motion-physics.js';
import { getNextBlinkDelayMs } from './shared/live-rig.js';
import {
  renderApprovalStackHtml,
  createApprovalClickGuardState,
  syncApprovalFirstSeen,
  evaluateApprovalActionClick,
  APPROVAL_APPEAR_GUARD_MS,
  HIGH_RISK_ARM_WINDOW_MS,
} from './shared/approval-card.js';
import {
  renderSentinelBadgesHtml,
  renderDebriefCardHtml,
  buildSentinelBadgeState,
  AMNESIA_AUTO_DISMISS_MS,
  makeCompactionKey,
} from './shared/sentinel-badges.js';
import {
  createMavatarPetController,
  resolveMavatarMode,
} from './shared/mavatar-pet.js';
import { createHeadAccessoryOverlay } from './shared/head-accessory-overlay.js';
import {
  renderBubbleContentHtml,
  getPersonaSwitchPreview,
  spawnBubbleFxParticles,
} from './shared/bubble-themes.js';
import {
  createBongoPulseController,
  createBongoSheetController,
} from './shared/bongo-typing.js';
import {
  createWorkPropOverlay,
  resolveWorkPropMode,
} from './shared/bongo-prop-overlay.js';
import {
  getNextAmbientDelayMs,
  canTriggerAmbient,
  AMBIENT_POOLS,
  pickAmbientLineAndPose,
} from './companion.js';

const stageEl = document.getElementById('stage');
let lastState = null;
let lastKey = '';
let lastVisualKey = '';
let lastSubKey = '';
let lastSentinelUiSig = '';
let debriefExpanded = false;
let lastSeenCompactionAt = 0;
let lastSeenCompactionKey = '';
let dismissedCompactionAt = 0;
let dismissedCompactionKey = '';
try {
  const savedCompKey = window.sessionStorage?.getItem('gp_seen_compaction_key') || '';
  if (savedCompKey) {
    lastSeenCompactionKey = savedCompKey;
    dismissedCompactionKey = savedCompKey;
  }
} catch {}
let amnesiaUiExpired = false;
let amnesiaFadeTimer = null;

// Persistent WebGL2 official mesh-avatar canvases & contact shadow (survives stageEl.innerHTML updates)
const desktopContactShadow = document.createElement('div');
desktopContactShadow.className = 'pet-contact-shadow';
desktopContactShadow.setAttribute('aria-hidden', 'true');
const desktopMavatarCanvas = document.createElement('canvas');
desktopMavatarCanvas.className = 'gp-mavatar-canvas';
desktopMavatarCanvas.setAttribute('aria-hidden', 'true');
const desktopMavatarGrabCanvas = document.createElement('canvas');
desktopMavatarGrabCanvas.className = 'gp-mavatar-canvas gp-mavatar-grab';
desktopMavatarGrabCanvas.setAttribute('data-variant', 'grab_nape');
desktopMavatarGrabCanvas.setAttribute('aria-hidden', 'true');
const desktopBongoEl = document.createElement('div');
desktopBongoEl.className = 'pet-bongo-sheet';
desktopBongoEl.setAttribute('aria-hidden', 'true');
const desktopWorkProp = createWorkPropOverlay({ surface: 'desktop' });
const desktopHeadAcc = createHeadAccessoryOverlay({ surface: 'desktop', baseUrl: '/sprites', cacheBust: 'acc-v2' });
let lastObservedTonePreset = null;
let desktopMavatarCtrl = null;
function ensureDesktopMavatar(skinName) {
  if (!desktopMavatarCtrl) {
    desktopMavatarCtrl = createMavatarPetController({
      canvas: desktopMavatarCanvas,
      grabCanvas: desktopMavatarGrabCanvas,
      mavatarBaseUrl: '/mavatar',
      initialSkin: skinName || 'default',
      onReady: () => { if (lastState) render(lastState, true); },
      onFallback: () => { if (lastState) render(lastState, true); },
    });
  } else if (skinName) {
    desktopMavatarCtrl.setSkin(skinName);
  }
  return desktopMavatarCtrl;
}
function ensureDesktopPetLayers(petBodyEl) {
  if (!petBodyEl) return;
  if (desktopContactShadow.parentElement !== petBodyEl || petBodyEl.firstElementChild !== desktopContactShadow) {
    petBodyEl.prepend(desktopContactShadow);
  }
  const animStage = petBodyEl.querySelector('.pet-anim-stage') || petBodyEl;
  if (desktopMavatarCanvas.parentElement !== animStage) {
    animStage.appendChild(desktopMavatarCanvas);
  }
  if (desktopMavatarGrabCanvas.parentElement !== animStage) {
    animStage.appendChild(desktopMavatarGrabCanvas);
  }
  if (desktopBongoEl.parentElement !== animStage) {
    animStage.appendChild(desktopBongoEl);
  }
  if (desktopWorkProp.el.parentElement !== petBodyEl) {
    petBodyEl.appendChild(desktopWorkProp.el);
  }
  if (desktopHeadAcc.el.parentElement !== petBodyEl) {
    petBodyEl.appendChild(desktopHeadAcc.el);
  }
}
const decodedSprites = new Set();
const failedSprites = new Set();
const pendingDecodeSprites = new Map();
let lastReadyMavatarMode = 'idle';

function resolveDesktopSpriteUrl(rawSrc, fallbackUrl = '') {
  if (!rawSrc) return fallbackUrl || '';
  if (failedSprites.has(rawSrc) && fallbackUrl) {
    return fallbackUrl;
  }
  return rawSrc;
}

const desktopBongoSheet = createBongoSheetController({ baseUrl: '/sprites', cacheBust: 'bongo-v2' });
let desktopCodingSpriteActive = false;

const desktopBongoCtrl = createBongoPulseController({
  isActive: () => Boolean(
    lastState &&
    !powerSaveActive &&
    !lastState?.settings?.staticFocusMode &&
    !isDraggingHost &&
    !chatOpen
  ),
  onTap: (_idx, _total, hand) => {
    if (!desktopCodingSpriteActive) desktopWorkProp.tapPaw(hand);
    desktopBongoSheet.tapForHand(hand);
  },
  onRest: () => {
    if (!desktopCodingSpriteActive) desktopWorkProp.setRest();
    desktopBongoSheet.rest();
  },
  onSpark: (hand) => {
    if (!desktopCodingSpriteActive) desktopWorkProp.spawnSpark(hand);
  },
});

function ensureSpriteDecoded(src, fallbackSrc = '') {
  if (!src) return false;
  const effSrc = resolveDesktopSpriteUrl(src, fallbackSrc);
  if (decodedSprites.has(effSrc)) return true;
  if (!pendingDecodeSprites.has(effSrc)) {
    const probe = new Image();
    const doneOk = () => {
      decodedSprites.add(effSrc);
      pendingDecodeSprites.delete(effSrc);
      if (lastState) render(lastState, true);
    };
    probe.onload = () => {
      if (typeof probe.decode === 'function') {
        probe.decode().then(doneOk, doneOk);
      } else {
        doneOk();
      }
    };
    probe.onerror = () => {
      failedSprites.add(effSrc);
      pendingDecodeSprites.delete(effSrc);
      if (fallbackSrc && fallbackSrc !== effSrc) {
        ensureSpriteDecoded(fallbackSrc, '');
      }
      if (lastState) render(lastState, true);
    };
    pendingDecodeSprites.set(effSrc, probe);
    probe.src = effSrc;
  }
  return false;
}

function bindDesktopImgFallback(imgEl) {
  if (!imgEl || imgEl.dataset.fbBound === '1') return;
  imgEl.dataset.fbBound = '1';
  imgEl.addEventListener('error', () => {
    const sf = imgEl.dataset.spriteFile || 'idle.webp';
    const fb = '/sprites/' + sf;
    const cur = imgEl.dataset.src || imgEl.getAttribute('src') || '';
    if (cur) failedSprites.add(cur);
    if (!cur.endsWith(fb)) {
      imgEl.dataset.src = fb;
      imgEl.src = fb;
      imgEl.classList.add('pet-sprite-fallback');
      ensureSpriteDecoded(fb, '');
    }
  });
}

function syncDesktopMavatar(petBodyEl, mode, skinName, {
  spriteReady = true,
  isTyping = false,
  activity = 'reading',
  isDragging = false,
  headpat = false,
  peeking = false,
} = {}) {
  if (!petBodyEl) return;
  const ctrl = ensureDesktopMavatar(skinName);
  ensureDesktopPetLayers(petBodyEl);
  if (mode && ctrl.isReadyForMode(mode)) {
    lastReadyMavatarMode = mode;
  }
  const effectiveMode = (!mode && !spriteReady && lastReadyMavatarMode && ctrl.isReadyForMode(lastReadyMavatarMode))
    ? lastReadyMavatarMode
    : mode;
  const active = Boolean(effectiveMode) && ctrl.isReadyForMode(effectiveMode);
  const effActivity = isTyping ? 'coding' : activity;
  const nowTs = Date.now();
  const draggingNow = Boolean(isDragging || effectiveMode === 'grab_nape');
  const jellyActive = nowTs < pokeJellyUntil && !draggingNow;
  const staticFocus = Boolean(lastState?.settings?.staticFocusMode);
  const propMode = resolveWorkPropMode(effActivity, {
    isDragging: draggingNow,
    isTyping,
    isPeeking: peeking,
    headpat,
  });
  const instantHideProp = draggingNow || peeking || headpat;
  const codingSpriteActive = propMode === 'coding' && !instantHideProp;
  desktopCodingSpriteActive = codingSpriteActive;
  ctrl.setMode((codingSpriteActive || powerSaveActive) ? null : effectiveMode, { activity: effActivity });
  desktopWorkProp.update({
    mode: codingSpriteActive ? 'none' : propMode,
    skin: skinName || 'default',
    instantHide: instantHideProp,
    staticFocus,
  });
  desktopHeadAcc.update({
    setting: lastState?.settings?.headAccessory || 'auto',
    status: lastState?.main?.status || 'idle',
    skin: skinName || 'default',
    instantHide: instantHideProp || codingSpriteActive,
  });
  const animStage = petBodyEl.querySelector('.pet-anim-stage');
  petBodyEl.classList.toggle('has-mavatar', active && !powerSaveActive && !codingSpriteActive);
  petBodyEl.classList.toggle('has-bongo-sheet', codingSpriteActive);
  petBodyEl.classList.toggle('is-dragging', draggingNow);
  desktopBongoEl.classList.toggle('is-active', codingSpriteActive);
  desktopBongoEl.classList.toggle('is-static', staticFocus || powerSaveActive);
  if (animStage) {
    animStage.classList.toggle('gemini-stretch', effectiveMode === 'stretch');
    animStage.classList.toggle('gemini-poke-jelly', jellyActive);
  }
  desktopBongoSheet.sync({
    el: desktopBongoEl,
    skin: skinName || 'default',
    staticFocus: staticFocus || instantHideProp || powerSaveActive,
  });
  desktopBongoCtrl.syncCodingActive(codingSpriteActive && !powerSaveActive && !staticFocus);
}
window.addEventListener('pointermove', (e) => {
  if (!desktopMavatarCtrl || !desktopMavatarCanvas.isConnected) return;
  const rect = desktopMavatarCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.42;
  const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
  const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));
  desktopMavatarCtrl.setPointer(nx, ny);
}, { passive: true });
let headpatUntil = 0;
let collapsedBubble = false;
let isPeeking = false;
let currentScale = 1.0;
let desktopPose = '';
let desktopTempSprite = '';
let desktopTempText = '';
let desktopTempKind = '';
let desktopTempUntil = 0;
let pokeJellyUntil = 0;
let pokeJellyTimer = null;
let seenOnlineGreeting = false;
let aiMoodSprite = '';
let aiMoodText = '';
let aiMoodUntil = 0;
let aiMoodTimer = null;
let transientTimer = null;
let chatFocusTimer = null;
let petClickTimer = null;
let isDraggingHost = false;
let rigSquint = false;
let typingPulseUntil = 0;
let typingBurstCount = 0;
let typingEndTimer = null;
let lastCursorTf = '';
let lastCursorDx = 0;
let lastCursorDy = 0;
let lastCursorMovedAt = 0;
let pokeCombo = 0;
let lastPokeAt = 0;
const MIN_STATE_HOLD_MS = 900;
const MIN_WORK_HOLD_MS = 2500;
let heldBaseStatus = '';
let heldBaseSince = 0;
let pendingHoldTimer = null;
let nextYawnAt = 0;
let yawnUntil = 0;
let yawnTimer = null;
let lastVisionTs = 0;
let lastCompactId = '';
let lastBreakToastTs = 0;
let powerSaveActive = false;
const approvalGuardState = createApprovalClickGuardState();
const armedChallengePromises = new Map();
const armedNonces = new Map();
const desktopCelebrationCtrl = createTurnCelebrationController({
  autoHideMs: 7000,
  storage: typeof window !== 'undefined' ? window.sessionStorage : null,
  onChange: () => { if (lastState) render(lastState, true); },
});

function clearTransientTimer() {
  if (transientTimer) {
    clearTimeout(transientTimer);
    transientTimer = null;
  }
}

function triggerDesktopPokeJelly(withShySmile = true) {
  if (pokeJellyTimer) {
    clearTimeout(pokeJellyTimer);
    pokeJellyTimer = null;
  }
  pokeJellyUntil = Date.now() + 500;
  if (withShySmile && desktopMavatarCtrl) {
    desktopMavatarCtrl.triggerPokeShy(2800);
  }
  const petBody = document.getElementById('petBody');
  const animStage = petBody?.querySelector('.pet-anim-stage');
  if (animStage) {
    animStage.classList.remove('gemini-poke-jelly');
    void animStage.offsetWidth;
    animStage.classList.add('gemini-poke-jelly');
  }
  pokeJellyTimer = setTimeout(() => {
    pokeJellyTimer = null;
    pokeJellyUntil = 0;
    if (lastState) render(lastState, true);
  }, 520);
}

const LANDING_QUIPS = [
  '着陆稳稳的，继续陪你干活~',
  '呼…终于回到地面啦！',
  '站稳了，接着刚才的进度继续！',
];

function pickLandingQuip() {
  return LANDING_QUIPS[Math.floor(Math.random() * LANDING_QUIPS.length)];
}

function setDesktopTransient(sprite, text, durationMs = 3600, kind = '') {
  clearTransientTimer();
  const safeDur = Math.max(600, Number(durationMs) || 3600);
  desktopTempSprite = sprite;
  desktopTempText = text;
  desktopTempKind = kind || (sprite === 'stretch.webp' ? 'stretch' : '');
  desktopTempUntil = Date.now() + safeDur;
  headpatUntil = 0;
  render(lastState, true);
  transientTimer = setTimeout(() => {
    transientTimer = null;
    if (Date.now() >= desktopTempUntil - 25) {
      desktopTempSprite = '';
      desktopTempText = '';
      desktopTempKind = '';
      desktopTempUntil = 0;
      render(lastState, true);
    }
  }, safeDur + 30);
}

// Chat window state
let chatOpen = false;
let activeSessionId = '';
let activeRequestId = '';
let chatMessages = [];
let chatWaiting = false;
let chatStreamText = '';
let chatAbortCtrl = null;
let chatDraftText = '';
let isComposingChat = false;
let lastChatLogKey = '';
let lastHostSync = { sleeping: null, active: null, attach: null, blacklist: '' };
let panelW = 316;
let panelH = 224;
try {
  const savedSz = JSON.parse(localStorage.getItem('gp_desktop_chat_size') || 'null');
  if (savedSz && typeof savedSz.w === 'number' && typeof savedSz.h === 'number') {
    panelW = Math.max(260, Math.min(410, Math.round(savedSz.w)));
    panelH = Math.max(190, Math.min(330, Math.round(savedSz.h)));
  }
} catch {}

let lastAmbient = { lastLine: '', lastPose: '' };
let ambientTimer = null;

const sound = createSoundSynth({
  isEnabled: () => lastState?.settings?.soundEnabled !== false,
});

function resolveSrc(file) {
  const sk = lastState?.settings?.skin;
  if (sk && sk !== 'default') return '/sprites/skins/' + sk + '/' + file;
  return '/sprites/' + file;
}

function postHost(msg) {
  try {
    if (window.chrome && window.chrome.webview) {
      window.chrome.webview.postMessage(JSON.stringify(msg));
    }
  } catch {}
}

let lastLocalFocusIdeAt = 0;
function requestFocusIde(windowTitle = '', projectName = '', { fromSse = false } = {}) {
  const now = Date.now();
  if (fromSse && now - lastLocalFocusIdeAt < 650) return false;
  if (!fromSse) lastLocalFocusIdeAt = now;
  postHost({
    type: 'focusIde',
    windowTitle: String(windowTitle || ''),
    projectName: String(projectName || ''),
  });
  return true;
}

function getHubToken() {
  return window.__GP_HUB_TOKEN__ || '';
}

function apiFetch(url, opts = {}) {
  const headers = Object.assign({}, opts.headers || {});
  const tok = getHubToken();
  if (tok) headers['X-Gemini-Pet-Token'] = tok;
  return fetch(url, Object.assign({}, opts, { headers }));
}

function sendSettings(patch) {
  apiFetch('/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  }).then((r) => r.json()).then((s) => render(s, true)).catch(() => {});
}

let lastHitRectsSig = '';
let hitRectRaf = 0;
let hitRectTimers = [];
let stageResizeObserver = null;

function clearHitRectFollowups() {
  for (const t of hitRectTimers) clearTimeout(t);
  hitRectTimers = [];
}

function pushHitRects() {
  const rects = [];
  const dpr = Math.max(1, Number(window.devicePixelRatio) || 1);
  const vw = Math.max(1, Number(window.innerWidth) || 450);
  const vh = Math.max(1, Number(window.innerHeight) || 640);
  const pushEl = (el) => {
    if (!el || el.style?.display === 'none') return;
    const r = el.getBoundingClientRect();
    if (!Number.isFinite(r.left) || !Number.isFinite(r.top) || r.width <= 0 || r.height <= 0) return;
    const left = Math.max(0, r.left - 6);
    const top = Math.max(0, r.top - 6);
    const right = Math.min(vw, r.right + 6);
    const bottom = Math.min(vh, r.bottom + 6);
    const cw = right - left;
    const ch = bottom - top;
    if (cw <= 0 || ch <= 0) return;
    rects.push({
      x: Math.round(left * dpr),
      y: Math.round(top * dpr),
      w: Math.round(cw * dpr),
      h: Math.round(ch * dpr),
    });
  };
  for (const sel of ['#approvalStack', '#dragHandle', '#chatPanel', '#petBody', '.chibis']) {
    pushEl(document.querySelector(sel));
  }
  for (const el of document.querySelectorAll('#approvalStack .conf-card')) {
    pushEl(el);
  }
  for (const el of document.querySelectorAll('#sentinelSlot .gp-sentinel-pill, #sentinelSlot .gp-debrief-card')) {
    pushEl(el);
  }
  const sig = JSON.stringify(rects);
  if (sig === lastHitRectsSig) return;
  lastHitRectsSig = sig;
  postHost({ type: 'hitRects', rects });
}

function schedulePushHitRects(withFollowup = false) {
  if (!hitRectRaf) {
    hitRectRaf = requestAnimationFrame(() => {
      hitRectRaf = 0;
      pushHitRects();
    });
  }
  if (withFollowup) {
    clearHitRectFollowups();
    for (const ms of [90, 240]) {
      hitRectTimers.push(setTimeout(() => {
        pushHitRects();
      }, ms));
    }
  }
}

function syncDesktopStackHeight(pendingCount) {
  const stackEl = document.getElementById('approvalStack');
  const sentinelEl = document.getElementById('sentinelSlot');
  const dragEl = document.getElementById('dragHandle');
  const stackH = stackEl ? Math.ceil(stackEl.getBoundingClientRect().height) : 0;
  const sentinelH = sentinelEl ? Math.ceil(sentinelEl.getBoundingClientRect().height) : 0;
  const bubbleH = (!chatOpen && dragEl && dragEl.style.display !== 'none')
    ? Math.ceil(dragEl.getBoundingClientRect().height)
    : 0;
  const abovePetsCssH =
    (stackH > 0 ? stackH + 8 : 0) +
    (sentinelH > 0 ? sentinelH + 6 : 0) +
    (bubbleH > 0 ? bubbleH + 10 : 0);
  const dpr = Math.max(1, Number(window.devicePixelRatio) || 1);
  const reportHeight = (pendingCount > 0 || abovePetsCssH > 165)
    ? Math.ceil(abovePetsCssH * dpr)
    : 0;
  if (window.__gpLastStackH !== reportHeight || window.__gpLastStackCnt !== pendingCount) {
    window.__gpLastStackH = reportHeight;
    window.__gpLastStackCnt = pendingCount;
    postHost({ type: 'stackState', count: pendingCount, height: reportHeight });
    schedulePushHitRects(true);
  }
}

window.addEventListener('resize', () => schedulePushHitRects(false));

if (stageEl) {
  stageEl.addEventListener('mouseenter', () => schedulePushHitRects(false));
  stageEl.addEventListener('mouseleave', () => schedulePushHitRects(false));
  if (typeof ResizeObserver === 'function') {
    stageResizeObserver = new ResizeObserver(() => schedulePushHitRects(false));
    stageResizeObserver.observe(stageEl);
  }
}

async function loadSession(id) {
  if (!id) {
    activeSessionId = '';
    chatMessages = [];
    render(lastState, true);
    return;
  }
  try {
    const resp = await apiFetch('/conversations/' + encodeURIComponent(id));
    if (!resp.ok) return;
    const data = await resp.json();
    if (data?.session) {
      activeSessionId = data.session.id;
      chatMessages = Array.isArray(data.session.messages) ? data.session.messages : [];
      render(lastState, true);
      scrollMessagesBottom();
    }
  } catch {}
}

async function createNewSession() {
  try {
    const resp = await apiFetch('/conversations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    const data = await resp.json();
    if (data?.session) {
      activeSessionId = data.session.id;
      chatMessages = [];
      render(lastState, true);
    }
  } catch {}
}

function scrollMessagesBottom() {
  requestAnimationFrame(() => {
    const box = document.getElementById('chatLog');
    if (box) box.scrollTop = box.scrollHeight;
  });
}

function isAiActiveNow(now = Date.now()) {
  return Boolean(chatWaiting || (aiMoodSprite && now < aiMoodUntil));
}

function setAiMoodState(sprite, text, durationMs = 6500) {
  if (aiMoodTimer) { clearTimeout(aiMoodTimer); aiMoodTimer = null; }
  aiMoodSprite = sprite || '';
  aiMoodText = text || '';
  aiMoodUntil = aiMoodSprite ? Date.now() + durationMs : 0;
  if (aiMoodSprite) {
    aiMoodTimer = setTimeout(() => {
      aiMoodTimer = null;
      if (Date.now() >= aiMoodUntil - 30) {
        aiMoodSprite = '';
        aiMoodText = '';
        aiMoodUntil = 0;
        render(lastState, true);
      }
    }, durationMs + 40);
  }
}

function setChatOpen(nextOpen, focusInput = true) {
  chatOpen = Boolean(nextOpen);
  postHost({ type: 'chatOpen', open: chatOpen, panelHeight: panelH });
  schedulePushHitRects(true);
  if (chatFocusTimer) { clearTimeout(chatFocusTimer); chatFocusTimer = null; }
  if (chatOpen) {
    sound.unlock();
    if (!activeSessionId && Array.isArray(lastState?.conversations) && lastState.conversations.length) {
      loadSession(lastState.conversations[0].id);
    }
  } else {
    if (chatAbortCtrl) {
      try { chatAbortCtrl.abort(); } catch {}
      chatAbortCtrl = null;
      chatWaiting = false;
      chatStreamText = '';
    }
    setAiMoodState('', '', 0);
  }
  render(lastState, true);
  if (chatOpen && focusInput) {
    chatFocusTimer = setTimeout(() => {
      chatFocusTimer = null;
      const inp = document.getElementById('chatInput');
      if (inp) inp.focus();
      scrollMessagesBottom();
    }, 30);
  }
}

async function sendChatMessage(rawText) {
  const text = String(rawText || '').trim();
  if (!text || chatWaiting) return;
  sound.unlock();
  chatDraftText = '';
  const curInp = document.getElementById('chatInput');
  if (curInp) curInp.value = '';
  chatWaiting = true;
  chatStreamText = '';
  clearTransientTimer();
  desktopTempUntil = 0;
  setAiMoodState('', '', 0);
  chatMessages.push({ role: 'user', text, ts: Date.now() });
  render(lastState, true);
  scrollMessagesBottom();

  if (chatAbortCtrl) {
    try { chatAbortCtrl.abort(); } catch {}
  }
  chatAbortCtrl = new AbortController();
  const sendSessionId = activeSessionId;
  let localReqId = '';

  try {
    const resp = await apiFetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: chatAbortCtrl.signal,
      body: JSON.stringify({ sessionId: sendSessionId || undefined, message: text, source: 'desktop' }),
    });
    if (!resp.ok || !resp.body) throw new Error('http_' + resp.status);

    const reader = resp.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buf = '';
    let curEvent = 'message';

    const handleSseEvent = (evName, data) => {
      if (evName === 'start') {
        if (!sendSessionId && data.sessionId) activeSessionId = data.sessionId;
        localReqId = data.requestId || '';
        activeRequestId = localReqId;
        return;
      }
      if (data.sessionId && activeSessionId && data.sessionId !== activeSessionId) return;
      if (data.requestId && activeRequestId && data.requestId !== activeRequestId) return;

      if (evName === 'mood') {
        if (data.sprite) {
          setAiMoodState(data.sprite, chatStreamText || '', 6500);
          if (data.mood === 'redhot' || data.mood === 'puffed') sound.play('ANGRY');
          else if (data.mood === 'pat' || data.mood === 'coaxed') sound.play('PURR');
          else sound.play('CHIME');
          updatePetVisualOnly();
        }
      } else if (evName === 'delta') {
        chatStreamText += String(data.text || '');
        const streamNode = document.getElementById('chatStreamMsg');
        if (streamNode) {
          streamNode.textContent = chatStreamText;
          scrollMessagesBottom();
        } else {
          render(lastState, true);
          scrollMessagesBottom();
        }
      } else if (evName === 'done') {
        const finalText = String(data.text || chatStreamText || '').trim();
        if (finalText) {
          chatMessages.push({ role: 'model', text: finalText, mood: data.mood || 'happy', ts: Date.now() });
        }
        chatWaiting = false;
        chatStreamText = '';
        if (data.sprite) {
          setAiMoodState(data.sprite, finalText, 6500);
        } else {
          setAiMoodState('', '', 0);
        }
        if (data.command === 'loaf') desktopPose = 'loaf';
        else if (data.command === 'float') desktopPose = 'float';
        else if (data.command === 'wake') desktopPose = '';
        sound.play('SPARKLE');
        render(lastState, true);
        scrollMessagesBottom();
      } else if (evName === 'error') {
        chatWaiting = false;
        chatStreamText = '';
        setAiMoodState('', '', 0);
        chatMessages.push({ role: 'model', text: '唔…刚刚走神了一下，再跟我说一遍好不好喵？', mood: 'oops', ts: Date.now() });
        render(lastState, true);
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf('\n')) !== -1) {
        const line = buf.slice(0, nl).replace(/\r$/, '');
        buf = buf.slice(nl + 1);
        if (!line) {
          curEvent = 'message';
          continue;
        }
        if (line.startsWith('event:')) {
          curEvent = line.slice(6).trim();
        } else if (line.startsWith('data:')) {
          try {
            handleSseEvent(curEvent, JSON.parse(line.slice(5).trim()));
          } catch {}
        }
      }
    }
  } catch (err) {
    if (err?.name !== 'AbortError') {
      chatWaiting = false;
      chatStreamText = '';
      chatMessages.push({ role: 'model', text: '好像有点连不上本地状态中心了，稍等下再戳我喵~', mood: 'oops', ts: Date.now() });
      render(lastState, true);
    }
  } finally {
    chatWaiting = false;
    chatAbortCtrl = null;
  }
}

function updatePetVisualOnly() {
  if (!lastState) return;
  const nowTs = Date.now();
  const main = lastState.main || {};
  const subs = lastState.subagents || [];
  const headpat = nowTs < headpatUntil;
  const aiActive = isAiActiveNow(nowTs);
  const hasDesktopTemp = nowTs < desktopTempUntil && desktopTempSprite;
  const overrideSprite = aiActive
    ? (chatWaiting ? 'thinking.webp' : aiMoodSprite)
    : (!headpat && hasDesktopTemp)
    ? desktopTempSprite
    : '';
  const body = document.getElementById('petBody');
  const slot = body?.querySelector('.pet-visual-slot');
  if (body && !isDraggingHost) {
    const html = renderMainGeminiImg(
      main.status,
      aiActive ? false : headpat,
      resolveSrc,
      isPeeking,
      subs.length > 0,
      overrideSprite
    );
    if (slot) slot.innerHTML = html;
    else body.innerHTML = '<div class="pet-visual-slot" style="position:relative;width:100%;height:100%">' + html + '</div>';
    ensureDesktopPetLayers(body);
  }
}

function scheduleAmbient() {
  if (ambientTimer) clearTimeout(ambientTimer);
  const activity = lastState?.settings?.bubbleActivity || 'normal';
  const delay = getNextAmbientDelayMs(activity);
  ambientTimer = setTimeout(() => {
    try {
      const now = Date.now();
      const main = lastState?.main || {};
      const ok = !lastState?.settings?.staticFocusMode && !isAiActiveNow(now) && canTriggerAmbient({
        isDragging: isDraggingHost,
        isDropping: false,
        isSleeping: powerSaveActive || main.status === 'sleeping',
        isChatOpen: chatOpen,
        isWaitingReply: chatWaiting,
        isApprovalActive: main.status === 'waiting_approval',
        isAgentBusy: Boolean(main.active),
        isContextMenuOpen: false,
        isHiddenByBlacklist: false,
      });
      if (ok && lastState && !collapsedBubble && now > desktopTempUntil && now > headpatUntil) {
        const preset = lastState?.settings?.tonePreset || 'catgirl';
        const pool = AMBIENT_POOLS[preset] || AMBIENT_POOLS.catgirl;
        const picked = pickAmbientLineAndPose(pool, lastAmbient);
        lastAmbient = { lastLine: picked.text, lastPose: picked.pose };
        const ambSprite = (!lastState?.settings?.staticFocusMode && Math.random() < 0.30)
          ? (MAIN_SPRITE_MAP[picked.pose] || 'idle.webp')
          : '';
        setDesktopTransient(ambSprite, picked.text, 5500);
      }
    } finally {
      scheduleAmbient();
    }
  }, delay);
}

const desktopPendulum = createNapePendulumSolver();
let desktopDragRaf = 0;
let desktopDragLastTs = 0;
let desktopDragVx = 0;
let desktopLandTimer = null;
let desktopBlinking = false;

function scheduleDesktopBlink() {
  setTimeout(() => {
    if (!powerSaveActive && !document.hidden && !isDraggingHost && lastState) {
      const stage = document.querySelector('#petBody .lr-stage');
      if (stage && stage.getAttribute('data-expr') === 'idle') {
        desktopBlinking = true;
        render(lastState, true);
        setTimeout(() => {
          desktopBlinking = false;
          if (lastState && !isDraggingHost) render(lastState, true);
        }, 150);
      }
    }
    scheduleDesktopBlink();
  }, getNextBlinkDelayMs());
}
scheduleDesktopBlink();

function stopDesktopDragPhysics(playLanding = false) {
  if (desktopDragRaf) {
    cancelAnimationFrame(desktopDragRaf);
    desktopDragRaf = 0;
  }
  desktopDragLastTs = 0;
  desktopDragVx = 0;
  desktopPendulum.reset();
  if (desktopMavatarCtrl) desktopMavatarCtrl.setDragMotion({ vx: 0, angleDeg: 0 });
  const petBody = document.getElementById('petBody');
  const animStage = petBody?.querySelector('.pet-anim-stage');
  const wrap = document.querySelector('#petBody .pet-visual-slot > div');
  if (petBody) {
    petBody.style.transform = '';
    petBody.style.transformOrigin = '';
  }
  if (wrap) {
    wrap.style.transform = '';
    wrap.style.transformOrigin = '';
  }
  if ((petBody || animStage || wrap) && playLanding && !powerSaveActive) {
    const bodyTarget = animStage || wrap;
    if (bodyTarget) {
      bodyTarget.classList.remove('gemini-land');
      void bodyTarget.offsetWidth;
      bodyTarget.classList.add('gemini-land');
    }
    if (petBody) {
      petBody.classList.remove('is-landing');
      void petBody.offsetWidth;
      petBody.classList.add('is-landing');
    }
    if (desktopLandTimer) clearTimeout(desktopLandTimer);
    desktopLandTimer = setTimeout(() => {
      desktopLandTimer = null;
      if (bodyTarget) bodyTarget.classList.remove('gemini-land');
      if (petBody) petBody.classList.remove('is-landing');
    }, 400);
  }
}

function tickDesktopDragPhysics(ts) {
  desktopDragRaf = 0;
  if (!isDraggingHost || powerSaveActive) return;
  const nowTs = typeof ts === 'number' ? ts : performance.now();
  const dtSec = desktopDragLastTs ? Math.min(0.05, Math.max(0.001, (nowTs - desktopDragLastTs) / 1000)) : 1 / 60;
  desktopDragLastTs = nowTs;
  const p = desktopPendulum.step(dtSec, {
    vxPxPerSec: desktopDragVx,
    holding: true,
    timeSec: nowTs / 1000,
  });
  if (desktopMavatarCtrl) {
    desktopMavatarCtrl.setDragMotion({ vx: desktopDragVx, angleDeg: p.angleDeg });
  }
  desktopDragVx *= 0.85;
  if (Math.abs(desktopDragVx) < 4) desktopDragVx = 0;
  const petBody = document.getElementById('petBody');
  if (petBody) {
    petBody.style.transformOrigin = NAPE_MOTION_CONFIG.napeOrigin;
    petBody.style.transform =
      'rotate(' + p.angleDeg.toFixed(2) + 'deg) scale(' + p.scaleX.toFixed(3) + ',' + p.scaleY.toFixed(3) + ')';
  }
  if (isDraggingHost) {
    desktopDragRaf = requestAnimationFrame(tickDesktopDragPhysics);
  }
}

if (window.chrome && window.chrome.webview) {
  window.chrome.webview.addEventListener('message', (ev) => {
    try {
      const msg = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
      if (msg && msg.type === 'cursor') {
        const rawDx = Number.isFinite(Number(msg.dx)) ? Number(msg.dx) : 0;
        const rawDy = Number.isFinite(Number(msg.dy)) ? Number(msg.dy) : 0;
        const tx = rawDx * 1.4;
        const ty = rawDy * 1.2;
        const rot = rawDx * 0.9;
        if (desktopMavatarCtrl && !lastState?.settings?.staticFocusMode) {
          desktopMavatarCtrl.setPointer(rawDx / 2.5, rawDy / 1.9);
        }
        if (isDraggingHost) {
          const deltaX = tx - lastCursorDx;
          if (Math.abs(deltaX) > 0.05) {
            desktopDragVx = Math.max(-1600, Math.min(1600, deltaX * 260));
          }
        }
        if (Math.abs(tx - lastCursorDx) > 0.08 || Math.abs(ty - lastCursorDy) > 0.08) {
          lastCursorMovedAt = Date.now();
          lastCursorDx = tx;
          lastCursorDy = ty;
        }
        const nextCursorTf = (lastState?.settings?.staticFocusMode || isDraggingHost)
          ? ''
          : ('translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) rotate(' + rot.toFixed(1) + 'deg)');
        if (nextCursorTf !== lastCursorTf) {
          lastCursorTf = nextCursorTf;
          const img = document.querySelector('#petBody .pet-sprite');
          if (img) {
            const mp = img.dataset.mirror === '1' ? 'scaleX(-1) ' : '';
            img.style.transform = (mp + lastCursorTf).trim();
          }
        }
      } else if (msg && msg.type === 'peekState') {
        isPeeking = Boolean(msg.peeking);
        render(lastState, true);
      } else if (msg && msg.type === 'powerSave') {
        powerSaveActive = Boolean(msg.active);
        stageEl.classList.toggle('power-save', powerSaveActive);
        if (powerSaveActive) {
          desktopBongoCtrl.stop();
          if (desktopDragRaf) {
            cancelAnimationFrame(desktopDragRaf);
            desktopDragRaf = 0;
          }
        }
        if (lastState) render(lastState, true);
      } else if (msg && msg.type === 'dragState') {
        const nextDrag = Boolean(msg.dragging);
        const wasDragging = isDraggingHost;
        if (nextDrag && Number.isFinite(Number(msg.vx))) {
          // Win32 PetForm sends _dragVx in px/16ms-tick; convert to px/s for pendulum solver
          desktopDragVx = Math.max(-1800, Math.min(1800, Number(msg.vx) * 60));
        }
        if (nextDrag && !wasDragging) {
          seenOnlineGreeting = true;
          sound.play('BOING');
        }
        if (nextDrag !== wasDragging) {
          isDraggingHost = nextDrag;
          stageEl.classList.toggle('is-dragging', nextDrag);
          rigSquint = false;
          if (nextDrag) {
            desktopWorkProp.update({ mode: 'none', instantHide: true });
            desktopHeadAcc.update({ instantHide: true });
            desktopBongoCtrl.stop();
            render(lastState, true);
            if (!desktopDragRaf && !powerSaveActive) {
              desktopDragLastTs = performance.now();
              desktopDragRaf = requestAnimationFrame(tickDesktopDragPhysics);
            }
          } else if (wasDragging) {
            stopDesktopDragPhysics(true);
            const stNow = lastState?.main?.status || 'idle';
            if (!isAiActiveNow() && stNow !== 'waiting_approval' && stNow !== 'error') {
              setDesktopTransient('', pickLandingQuip(), 2000, 'landing');
            } else {
              render(lastState, true);
            }
          }
        }
      } else if (msg && msg.type === 'inputPulse') {
        const curCfg = lastState?.settings || {};
        const now = Date.now();
        if (curCfg.typingSync !== false && !curCfg.staticFocusMode && (now - lastCursorMovedAt > 180)) {
          const wasBurst = now < typingPulseUntil && typingBurstCount >= 4;
          const wasActive = now < typingPulseUntil;
          typingBurstCount = wasActive ? Math.min(20, typingBurstCount + 1) : 1;
          typingPulseUntil = now + 2800;
          if (typingEndTimer) clearTimeout(typingEndTimer);
          typingEndTimer = setTimeout(() => {
            typingEndTimer = null;
            if (Date.now() >= typingPulseUntil - 20) {
              typingBurstCount = 0;
              render(lastState, true);
            }
          }, 2850);
          if (!wasBurst && typingBurstCount >= 4 && !isAiActiveNow(now)) {
            render(lastState, true);
          }
          if (typingBurstCount >= 4 && !isAiActiveNow(now)) {
            desktopBongoCtrl.notifyInput();
          }
        }
      }
    } catch {}
  });
}

function forceReleaseDesktopDrag(notifyHost = true) {
  if (!isDraggingHost && !rigSquint) return;
  isDraggingHost = false;
  stageEl.classList.remove('is-dragging');
  rigSquint = false;
  stopDesktopDragPhysics(false);
  if (notifyHost) postHost({ type: 'dragEnd' });
  if (lastState) render(lastState, true);
}

window.addEventListener('blur', () => {
  forceReleaseDesktopDrag(true);
  if (chatOpen && !chatWaiting) {
    setChatOpen(false, false);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) forceReleaseDesktopDrag(true);
});

window.addEventListener('pointercancel', () => {
  forceReleaseDesktopDrag(true);
});

window.addEventListener('mousemove', (e) => {
  if (isDraggingHost && (e.buttons & 1) === 0) {
    forceReleaseDesktopDrag(true);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.altKey && e.key.toLowerCase() === 'c') {
    e.preventDefault();
    setChatOpen(!chatOpen);
  } else if (e.key === 'Escape' && chatOpen) {
    e.preventDefault();
    setChatOpen(false, false);
  }
});

window.addEventListener('wheel', (e) => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  const step = e.deltaY < 0 ? 0.08 : -0.08;
  currentScale = Math.max(0.6, Math.min(1.6, Math.round((currentScale + step) * 100) / 100));
  stageEl.style.transform = 'scale(' + currentScale + ')';
  if (chatOpen) {
    postHost({ type: 'chatOpen', open: true, panelHeight: Math.round(panelH * currentScale) });
  }
  requestAnimationFrame(pushHitRects);
  sendSettings({ scale: currentScale });
}, { passive: false });

function render(state, force = false) {
  if (!state) return;
  lastState = state;
  const cfg = state.settings || {};
  const staticFocus = Boolean(cfg.staticFocusMode);
  stageEl.classList.toggle('static-focus', staticFocus);
  applySkinTokens(stageEl, cfg.skin || 'default', false);
  if (typeof cfg.scale === 'number') {
    currentScale = cfg.scale;
    stageEl.style.transform = 'scale(' + currentScale + ')';
  }
  const headpat = Date.now() < headpatUntil;
  const nowTs = Date.now();
  const main = state.main || {};
  const rawStatus = main.status || 'idle';
  const isWorkHoldStatus = (s) => s === 'writing' || s === 'coding' || s === 'reading' || s === 'thinking' || s === 'terminal' || s === 'searching' || s === 'browser';
  const holdRequiredMs = isWorkHoldStatus(heldBaseStatus) ? MIN_WORK_HOLD_MS : MIN_STATE_HOLD_MS;
  const bypassHold = !heldBaseStatus || rawStatus === 'error' || rawStatus === 'waiting_approval' || rawStatus === 'celebrating' || rawStatus === 'praising' || rawStatus === 'compact';
  if (rawStatus !== heldBaseStatus) {
    if (bypassHold || nowTs - heldBaseSince >= holdRequiredMs) {
      heldBaseStatus = rawStatus;
      heldBaseSince = nowTs;
      if (pendingHoldTimer) { clearTimeout(pendingHoldTimer); pendingHoldTimer = null; }
    } else if (!pendingHoldTimer) {
      const waitMs = Math.max(40, holdRequiredMs - (nowTs - heldBaseSince) + 10);
      pendingHoldTimer = setTimeout(() => {
        pendingHoldTimer = null;
        if (lastState) render(lastState, true);
      }, waitMs);
    }
  }
  const baseStatus = heldBaseStatus || rawStatus;

  if (state.visionResult && state.visionResult.ts && state.visionResult.ts !== lastVisionTs) {
    lastVisionTs = state.visionResult.ts;
    clearTransientTimer();
    desktopTempSprite = 'vision-peek.webp';
    desktopTempText = state.visionResult.text;
    desktopTempUntil = nowTs + 9000;
  } else if (state.compactEvent && state.compactEvent.id && state.compactEvent.id !== lastCompactId) {
    lastCompactId = state.compactEvent.id;
    if (cfg.compactNotify !== false && !isDraggingHost && !isAiActiveNow(nowTs) && !main.active) {
      setDesktopTransient(staticFocus ? '' : 'compact.webp', state.compactEvent.summary || '上下文已自动压缩瘦身', 3000);
    }
  } else if (state.energy?.breakDue && nowTs - lastBreakToastTs > 600000) {
    lastBreakToastTs = nowTs;
    clearTransientTimer();
    desktopTempSprite = 'pomodoro-tea.webp';
    desktopTempText = '主人已经连续专注 ' + state.energy.workMinutes + ' 分钟啦，起身喝口水伸个懒腰喵💧';
    desktopTempUntil = nowTs + 8000;
  }

  const nextSleeping = baseStatus === 'sleeping';
  const nextActive = Boolean(main.active);
  const nextAttach = cfg.desktopAttach !== false;
  if (lastHostSync.sleeping !== nextSleeping) {
    lastHostSync.sleeping = nextSleeping;
    postHost({ type: 'sleepState', sleeping: nextSleeping });
  }
  if (lastHostSync.active !== nextActive) {
    lastHostSync.active = nextActive;
    postHost({ type: 'agentState', active: nextActive });
  }
  if (lastHostSync.attach !== nextAttach) {
    lastHostSync.attach = nextAttach;
    postHost({ type: 'syncAttach', attach: nextAttach });
  }
  if (Array.isArray(cfg.processBlacklist)) {
    const blSig = cfg.processBlacklist.join('|');
    if (lastHostSync.blacklist !== blSig) {
      lastHostSync.blacklist = blSig;
      postHost({ type: 'syncBlacklist', list: cfg.processBlacklist });
    }
  }

  const pendingList = Array.isArray(state.pendingConfirmations) ? state.pendingConfirmations : [];
  const topApproval = pendingList.find((x) => x.kind === 'approval');
  stageEl.classList.toggle(
    'idle-flat',
    !chatOpen && !topApproval && !isDraggingHost && (baseStatus === 'idle' || baseStatus === 'bored' || baseStatus === 'sleeping')
  );
  const aiActive = isAiActiveNow(nowTs);
  const isBusyWorking = aiActive || (main.active && baseStatus !== 'idle' && baseStatus !== 'bored' && baseStatus !== 'sleeping');
  const amb = state.ambientBubble && (!state.ambientBubble.expiresAt || nowTs < state.ambientBubble.expiresAt) ? state.ambientBubble : null;
  const activeAmbient = amb && !topApproval && !chatOpen && !isDraggingHost && !headpat && !isBusyWorking ? amb : null;
  if (activeAmbient && window.__gpLastAmbientId !== activeAmbient.id) {
    window.__gpLastAmbientId = activeAmbient.id;
    clearTransientTimer();
    desktopTempUntil = 0;
    if (cfg.soundEnabled !== false) {
      const m = activeAmbient.mood;
      sound.play(m === 'redhot' || m === 'puffed' ? 'ANGRY' : (m === 'pat' || m === 'coaxed' ? 'PURR' : (m === 'celebrating' ? 'SPARKLE' : 'CHIME')));
    }
    const remMs = Math.max(1200, (activeAmbient.expiresAt || (nowTs + 8500)) - nowTs);
    transientTimer = setTimeout(() => {
      transientTimer = null;
      if (!window.__gpAmbHover) render(lastState, true);
    }, remMs + 120);
  }

  const hasDesktopTempMsg = nowTs < desktopTempUntil && Boolean(desktopTempText);
  const hasDesktopTempSprite = !staticFocus && nowTs < desktopTempUntil && Boolean(desktopTempSprite);
  const hasDesktopTemp = hasDesktopTempMsg || hasDesktopTempSprite;
  const isTyping = !staticFocus && nowTs < typingPulseUntil && typingBurstCount >= 4 && !isBusyWorking && !headpat && !isDraggingHost && !chatOpen;
  let isYawning = false;
  if (baseStatus === 'bored' && !staticFocus && !isBusyWorking && !headpat && !hasDesktopTempSprite && !isDraggingHost) {
    if (!nextYawnAt) nextYawnAt = nowTs + 45000 + Math.floor(Math.random() * 45000);
    if (nowTs >= nextYawnAt && nowTs >= yawnUntil) {
      yawnUntil = nowTs + 3600;
      nextYawnAt = yawnUntil + 45000 + Math.floor(Math.random() * 45000);
      if (yawnTimer) clearTimeout(yawnTimer);
      yawnTimer = setTimeout(() => {
        yawnTimer = null;
        if (lastState) render(lastState, true);
      }, 3650);
    }
    isYawning = nowTs < yawnUntil;
  } else if (yawnUntil || nextYawnAt) {
    yawnUntil = 0;
    nextYawnAt = 0;
    if (yawnTimer) { clearTimeout(yawnTimer); yawnTimer = null; }
  }
  // Priority: 拖拽 > 审批 > AI 活跃对话 > 手动互动(摸头/瞬时动作) > 随机闲置 > 打字 > 久置打哈欠 > baseState
  const overrideSprite = topApproval && !isDraggingHost
    ? 'approval-wave.webp'
    : aiActive && !isDraggingHost
    ? (chatWaiting ? 'thinking.webp' : aiMoodSprite)
    : headpat && !isDraggingHost
    ? 'pat.webp'
    : hasDesktopTempSprite && !isDraggingHost
    ? desktopTempSprite
    : (!staticFocus && activeAmbient?.sprite)
    ? activeAmbient.sprite
    : isYawning
    ? 'yawn.webp'
    : (desktopPose === 'loaf' ? 'loaf.webp' : desktopPose === 'float' ? 'float.webp' : '');
  const ctxSnap = state.sentinel?.context;
  const compAt = Number(ctxSnap?.lastCompactionAt || 0);
  const compKey = makeCompactionKey(ctxSnap);
  if (ctxSnap?.state === 'AMNESIA_WINDOW' && compKey && compKey !== lastSeenCompactionKey) {
    lastSeenCompactionAt = compAt;
    lastSeenCompactionKey = compKey;
    amnesiaUiExpired = false;
    if (amnesiaFadeTimer) clearTimeout(amnesiaFadeTimer);
    amnesiaFadeTimer = setTimeout(() => {
      amnesiaFadeTimer = null;
      amnesiaUiExpired = true;
      dismissedCompactionKey = compKey;
      try { window.sessionStorage?.setItem('gp_seen_compaction_key', compKey); } catch {}
      if (lastState) render(lastState, true);
    }, AMNESIA_AUTO_DISMISS_MS);
  }
  const desktopBadgeOpts = {
    dismissedCompactionAt,
    dismissedCompactionKey,
    amnesiaUiExpired,
  };
  const sentinelBadgeState = buildSentinelBadgeState(state, desktopBadgeOpts);
  const sentinelUiSig = sentinelBadgeState.digest + '|' + (debriefExpanded ? '1' : '0');
  const celebrateBubble = desktopCelebrationCtrl.sync(main, { hovered: Boolean(window.__gpAmbHover) });
  const key = JSON.stringify({
    h: headpat, pk: isPeeking, c: collapsedBubble, ov: overrideSprite, dp: desktopPose, bs: baseStatus,
    dg: isDraggingHost, sq: rigSquint, tp: isTyping, yn: isYawning, sf: staticFocus, sk: cfg.skin || 'default',
    co: chatOpen, cw: chatWaiting, am: aiMoodSprite, au: aiMoodUntil > nowTs,
    cm: chatMessages.length, cs: chatStreamText,
    as: activeSessionId, pw: panelW, ph: panelH,
    m: state.main, s: state.subagents, p: cfg.praiseMode, af: state.affinity?.label,
    on: state.chatOnline, tn: cfg.tonePreset, pc: pendingList.map((x) => x.id + ':' + x.remindCount + ':' + x.canQuickAction),
    ab: activeAmbient ? activeAmbient.id : '', cb: celebrateBubble.visible ? `${celebrateBubble.turnId}:${celebrateBubble.text}` : '',
    sn: sentinelUiSig,
  });
  if (!force && key === lastKey) return;
  lastKey = key;

  if (!window.__gpSeenConfs) window.__gpSeenConfs = {};
  let playConfSound = false;
  for (const item of pendingList) {
    const prevR = window.__gpSeenConfs[item.id];
    if (prevR === undefined || item.remindCount > prevR) {
      playConfSound = true;
    }
    window.__gpSeenConfs[item.id] = item.remindCount || 0;
  }
  if (playConfSound && cfg.alertSound !== false) {
    sound.play('CHIME');
  }

  const subs = state.subagents || [];
  const label = isDraggingHost
    ? '被拎起来啦'
    : topApproval
    ? '等待审批'
    : aiActive
    ? (chatWaiting ? '思考回复中' : 'AI 对话中')
    : headpat
    ? '互动中'
    : hasDesktopTempMsg
    ? (desktopTempKind === 'stretch'
      ? '伸懒腰'
      : desktopTempKind === 'landing'
      ? (STATUS_LABELS[baseStatus] || '待机摸鱼')
      : desktopTempKind === 'poke'
      ? '互动中'
      : (STATUS_LABELS[desktopTempSprite ? desktopTempSprite.replace('.webp', '') : ''] || STATUS_LABELS[baseStatus] || '互动中'))
    : activeAmbient
    ? (activeAmbient.event === 'user_poke' || activeAmbient.event === 'chip_followup' || activeAmbient.event === 'physical_combo'
      ? '互动中'
      : (STATUS_LABELS[activeAmbient.mood] || '闲聊中'))
    : isTyping
    ? '一起敲代码'
    : (STATUS_LABELS[desktopPose || baseStatus] || STATUS_LABELS[baseStatus] || baseStatus || '待机');
  const isCelebratingReaction = !isDraggingHost && !topApproval && !aiActive && !headpat && !hasDesktopTempMsg && celebrateBubble.visible;
  let resolvedMainActionText = main.actionText;
  if (typeof resolvedMainActionText === 'string' && resolvedMainActionText.includes('Gemini 娘已上线')) {
    if (seenOnlineGreeting) {
      resolvedMainActionText = '正在待机，随时叫我喵~';
    } else {
      seenOnlineGreeting = true;
    }
  } else if (main.active || (rawStatus && rawStatus !== 'idle')) {
    seenOnlineGreeting = true;
  }
  const bubbleMsg = isDraggingHost
    ? '呜哇哇别拎人家后颈皮嘛 >_<'
    : aiActive
    ? (chatWaiting ? '正在认真思考主人的问题喵…' : (aiMoodText || resolvedMainActionText))
    : headpat
    ? (state.memory?.quip || '呼噜噜…再多摸一下喵～')
    : hasDesktopTempMsg
    ? desktopTempText
    : isCelebratingReaction
    ? celebrateBubble.text
    : activeAmbient
    ? activeAmbient.text
    : isTyping
    ? '哒哒哒…陪主人一起飞速敲代码中✦'
    : (desktopPose === 'loaf' ? '趴在桌面上暖呼呼地打盹喵～' : desktopPose === 'float' ? '反重力悬浮中～' : resolvedMainActionText);

  const dragSpriteFile = 'grab-nape-squint.webp';
  const useDesktopRig = false;
  const mainVisualHtml = renderMainGeminiImg(baseStatus, aiActive ? false : headpat, resolveSrc, isPeeking, subs.length > 0, isDraggingHost ? dragSpriteFile : overrideSprite, { isDragging: isDraggingHost, isBlinking: false });

  const chibisHtml = subs.length
    ? '<div class="chibis">' + subs.map((s, i) => {
        const rawSubText = (i === 0 && activeAmbient?.subagentLine)
          ? activeAmbient.subagentLine
          : (s.actionText || '');
        const cleanSubText = (!rawSubText || rawSubText.includes('已出动！正在执行') || rawSubText.includes('子代理小分身'))
          ? '执行子任务中'
          : rawSubText;
        const subText = cleanSubText.length > 18 ? cleanSubText.slice(0, 17) + '…' : cleanSubText;
        const rawSubRole = String(s.role || '').trim();
        const subRole = (!rawSubRole || rawSubRole === '子代理小分身' || rawSubRole === 'Gemini 娘' || rawSubRole.toLowerCase() === 'subagent')
          ? ('子代理 #' + (i + 1))
          : rawSubRole;
        return '<div class="chibi">' +
          '<div class="chibi-bubble">' + escHtml(subText) + '</div>' +
          '<div class="chibi-svg">' + renderChibiImg(s.status, i, resolveSrc, cfg.skin || 'default') + '</div>' +
          '<div class="chibi-tag">' + escHtml(subRole) + '</div>' +
        '</div>';
      }).join('') + '</div>'
    : '';

  const isApproval = main.status === 'waiting_approval';
  const presetObj = (state.tonePresets || []).find((t) => t.id === (cfg.tonePreset || 'catgirl'));
  const toneLabel = presetObj ? presetObj.label : '原版猫娘';
  const affinityLabel = state.affinity?.label || 'Lv.1';
  const convList = Array.isArray(state.conversations) ? state.conversations : [];
  const sessionOpts = convList.map((c) => (
    '<option value="' + escHtml(c.id) + '" ' + (c.id === activeSessionId ? 'selected' : '') + '>' + escHtml(c.title || '新对话') + '</option>'
  )).join('');

  const msgsHtml = chatMessages.length
    ? chatMessages.map((m) => (
        '<div class="chat-msg ' + (m.role === 'user' ? 'me' : 'pet') + '">' + escHtml(m.text) + '</div>'
      )).join('')
    : '<div class="chat-empty">' + (state.chatOnline ? '点我聊聊近况，或者问我刚刚的报错呀~' : '离线模式：支持 /pat /loaf /sleep 等动作口令，或设置 API Key 解锁真 AI 对话~') + '</div>';

  const chatPanelHtml =
    '<div class="chat-panel" id="chatPanel" style="width:' + panelW + 'px;height:' + panelH + 'px">' +
      '<div class="chat-head">' +
        '<span class="chat-badge">' + escHtml(toneLabel) + '</span>' +
        '<span class="chat-aff">♥ ' + escHtml(affinityLabel) + '</span>' +
        '<select class="chat-sess" id="chatSessSel" title="切换历史会话">' +
          '<option value="">当前会话</option>' + sessionOpts +
        '</select>' +
        '<button class="cbtn" id="btnChatNew" title="新会话">＋</button>' +
        '<button class="cbtn" id="btnChatClose" title="收起 (Esc)">—</button>' +
      '</div>' +
      '<div class="chat-log" id="chatLog">' +
        msgsHtml +
        (chatWaiting ? '<div class="chat-msg pet streaming" id="chatStreamMsg">' + escHtml(chatStreamText || '…') + '</div>' : '') +
      '</div>' +
      '<form class="chat-foot" id="chatForm">' +
        '<input class="chat-input" id="chatInput" type="text" placeholder="跟 Gemini 娘说点啥..." value="' + escHtml(chatDraftText) + '" ' + (chatWaiting ? 'disabled' : '') + ' />' +
        '<button class="chat-send" type="submit" title="发送" aria-label="发送" ' + (chatWaiting ? 'disabled' : '') + '>' + (chatWaiting ? '…' : '↑') + '</button>' +
      '</form>' +
      '<div class="chat-resize" id="chatResize" title="拖拽调整大小">◢</div>' +
    '</div>';

  const chipsInnerHtml = activeAmbient && Array.isArray(activeAmbient.chips) && activeAmbient.chips.length
    ? '<div class="desk-chips">' + activeAmbient.chips.map((ch) => (
        '<button type="button" class="desk-chip" data-amb-id="' + escHtml(activeAmbient.id) + '" data-amb-label="' + escHtml(ch.label) + '" data-amb-intent="' + escHtml(ch.intent || ch.label) + '">' + escHtml(ch.label) + '</button>'
      )).join('') + '</div>'
    : '';
  const chipsSig = activeAmbient && Array.isArray(activeAmbient.chips) && activeAmbient.chips.length
    ? activeAmbient.id + ':' + activeAmbient.chips.map((ch) => ch.label).join('|')
    : '';

  const nextTonePreset = state?.settings?.tonePreset || 'catgirl';
  if (lastObservedTonePreset !== null && nextTonePreset !== lastObservedTonePreset) {
    const pv = getPersonaSwitchPreview(nextTonePreset);
    setDesktopTransient('', pv.text, 3400, 'persona_preview');
    const bodyElForFx = stageEl.querySelector('#petBody');
    if (bodyElForFx) spawnBubbleFxParticles(bodyElForFx, pv.fx);
  }
  lastObservedTonePreset = nextTonePreset;

  const cleanBubbleMsg = stripSparkle(bubbleMsg);
  const bubbleContentHtml = renderBubbleContentHtml(cleanBubbleMsg, { escHtml });
  const hideDismissedCelebrateBubble = baseStatus === 'celebrating' && !celebrateBubble.visible && Boolean(main.reactionText) && !isTyping;
  const shouldShowBubble = !((collapsedBubble || hideDismissedCelebrateBubble) && !isApproval && !isDraggingHost && !hasDesktopTemp && !activeAmbient);
  const rightActionText = isApproval
    ? '点击拉起窗口'
    : isCelebratingReaction
    ? '点击关闭'
    : subs.length
    ? ('子代理×' + subs.length)
    : '点击聊天';
  const praiseTextClean = main.praiseLine && !activeAmbient && !isCelebratingReaction ? stripSparkle(main.praiseLine) : '';
  const bubbleHtml =
    '<div class="bubble' + (isApproval ? ' approval-warn' : '') + '" id="dragHandle" style="display:' + (shouldShowBubble ? '' : 'none') + '">' +
      '<div class="bhead">' +
        '<span class="pill"><span class="pill-dot"></span><span class="pill-txt">' + escHtml(label) + '</span></span>' +
        '<span class="bhead-right">' +
          '<span class="subcount">' + escHtml(rightActionText) + '</span>' +
          '<button type="button" class="bclose" id="btnHide" title="隐藏桌面桌宠" aria-label="隐藏桌面桌宠">×</button>' +
        '</span>' +
      '</div>' +
      '<div class="btext" id="bubbleClick" data-raw-msg="' + escHtml(cleanBubbleMsg) + '" title="' + escHtml(cleanBubbleMsg) + '">' + bubbleContentHtml + '</div>' +
      '<div class="desk-chips-slot" data-chips-sig="' + escHtml(chipsSig) + '">' + chipsInnerHtml + '</div>' +
      '<div class="bpraise" style="display:' + (praiseTextClean ? '' : 'none') + '">' + escHtml(praiseTextClean) + '</div>' +
    '</div>';

  function bindDragChipButtons(root) {
    if (!root) return;
    root.querySelectorAll('.desk-chip').forEach((chipBtn) => {
      chipBtn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
      chipBtn.addEventListener('mouseup', (e) => { e.stopPropagation(); });
      chipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.unlock();
        sound.play('CHIME');
        chipBtn.disabled = true;
        apiFetch('/ambient/chip', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            utteranceId: chipBtn.getAttribute('data-amb-id') || '',
            chipLabel: chipBtn.getAttribute('data-amb-label') || '',
            chipIntent: chipBtn.getAttribute('data-amb-intent') || '',
          }),
        }).catch(() => {});
      });
    });
  }

  syncApprovalFirstSeen(pendingList, nowTs, approvalGuardState);
  const stackHtml = renderApprovalStackHtml({
    surface: 'desktop',
    items: pendingList,
    maxVisible: 4,
    guardState: approvalGuardState,
    nowMs: nowTs,
  });

  const sentinelUiHtml =
    renderSentinelBadgesHtml({ surface: 'desktop', state, badgeOpts: desktopBadgeOpts }) +
    renderDebriefCardHtml({ surface: 'desktop', state, expanded: debriefExpanded });

  function bindSentinelActions(root) {
    if (!root) return;
    root.querySelectorAll('[data-gp-amnesia-close]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        dismissedCompactionAt = lastSeenCompactionAt || Number(lastState?.sentinel?.context?.lastCompactionAt || 0) || 1;
        dismissedCompactionKey = lastSeenCompactionKey || makeCompactionKey(lastState?.sentinel?.context);
        if (dismissedCompactionKey) {
          try { window.sessionStorage?.setItem('gp_seen_compaction_key', dismissedCompactionKey); } catch {}
        }
        if (lastState) render(lastState, true);
      });
    });
    root.querySelectorAll('[data-gp-anchor-copy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const txt = btn.getAttribute('data-gp-anchor-copy') || '';
        if (txt && navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
      });
    });
    root.querySelectorAll('[data-gp-sentinel-copy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const txt = btn.getAttribute('data-gp-sentinel-copy') || '';
        if (txt && navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
      });
    });
    root.querySelectorAll('[data-gp-sentinel-snooze]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        apiFetch('/sentinel/snooze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ durationMs: 90000 }),
        }).catch(() => {});
      });
    });
    root.querySelectorAll('[data-gp-duty-toggle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        debriefExpanded = !debriefExpanded;
        if (lastState) render(lastState, true);
      });
    });
    root.querySelectorAll('[data-gp-duty-ack]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        debriefExpanded = false;
        apiFetch('/duty/ack', { method: 'POST' }).catch(() => {});
      });
    });
  }

  const subSig = subs.map((x) => `${x.id}:${x.status}:${x.role || ''}:${x.actionText || ''}`).join('|') + '|' + (activeAmbient?.subagentLine || '');
  const chatLogKey = JSON.stringify({
    as: activeSessionId,
    cm: chatMessages.length,
    cw: chatWaiting,
    on: Boolean(state.chatOnline),
    cl: convList.map((c) => c.id + ':' + (c.title || '')),
  });
  const visualKey = JSON.stringify({
    dg: isDraggingHost, rig: useDesktopRig, sk: cfg.skin || 'default',
    co: chatOpen, pw: panelW, ph: panelH,
    pc: pendingList.map((x) => `${x.id}:${x.kind || ''}:${x.subtype || ''}:${x.riskLevel || ''}:${x.remindCount || 0}:${x.canQuickAction ? 1 : 0}:${x.summary || ''}`),
    isApproval,
  });

  const mavatarMode = resolveMavatarMode(baseStatus, {
    isDragging: isDraggingHost,
    headpat: aiActive ? false : headpat,
    isPeeking,
    isTyping,
    hasOverrideSprite: Boolean(overrideSprite),
    overrideSprite,
  });

  if (visualKey === lastVisualKey) {
    const petsRowNow = stageEl.querySelector('.pets-row');
    const petBodyNow = document.getElementById('petBody');
    const dragElNow = document.getElementById('dragHandle');
    const chatPanelNow = document.getElementById('chatPanel');
    const canPartial = petsRowNow && petBodyNow && (chatOpen ? Boolean(chatPanelNow) : Boolean(dragElNow));
    if (canPartial) {
      if (chatOpen && chatPanelNow) {
        const badgeEl = chatPanelNow.querySelector('.chat-badge');
        if (badgeEl && badgeEl.textContent !== toneLabel) badgeEl.textContent = toneLabel;
        const affEl = chatPanelNow.querySelector('.chat-aff');
        const nextAff = '♥ ' + affinityLabel;
        if (affEl && affEl.textContent !== nextAff) affEl.textContent = nextAff;
        const inpEl = document.getElementById('chatInput');
        if (inpEl) inpEl.disabled = chatWaiting;
        const sendBtn = chatPanelNow.querySelector('.chat-send');
        if (sendBtn) {
          sendBtn.disabled = chatWaiting;
          sendBtn.textContent = chatWaiting ? '…' : '↑';
        }
        if (chatLogKey !== lastChatLogKey) {
          lastChatLogKey = chatLogKey;
          const logEl = document.getElementById('chatLog');
          if (logEl) {
            logEl.innerHTML = msgsHtml + (chatWaiting ? '<div class="chat-msg pet streaming" id="chatStreamMsg">' + escHtml(chatStreamText || '…') + '</div>' : '');
            scrollMessagesBottom();
          }
          const sessEl = document.getElementById('chatSessSel');
          if (sessEl) {
            sessEl.innerHTML = '<option value="">当前会话</option>' + sessionOpts;
            sessEl.value = activeSessionId;
          }
        } else if (chatWaiting) {
          const streamEl = document.getElementById('chatStreamMsg');
          if (streamEl && streamEl.textContent !== (chatStreamText || '…')) {
            streamEl.textContent = chatStreamText || '…';
            scrollMessagesBottom();
          }
        }
      } else if (dragElNow) {
        const wantDisp = shouldShowBubble ? '' : 'none';
        if (dragElNow.style.display !== wantDisp) dragElNow.style.display = wantDisp;
        const btextEl = dragElNow.querySelector('.btext');
        if (btextEl && btextEl.getAttribute('data-raw-msg') !== cleanBubbleMsg) {
          btextEl.setAttribute('data-raw-msg', cleanBubbleMsg);
          btextEl.innerHTML = bubbleContentHtml;
          btextEl.title = cleanBubbleMsg;
        }
        const pillTxtEl = dragElNow.querySelector('.pill-txt');
        if (pillTxtEl && pillTxtEl.textContent !== label) {
          pillTxtEl.textContent = label;
        }
        const subCntEl = dragElNow.querySelector('.subcount');
        if (subCntEl && subCntEl.textContent !== rightActionText) subCntEl.textContent = rightActionText;
        const chipsSlot = dragElNow.querySelector('.desk-chips-slot');
        if (chipsSlot && chipsSlot.getAttribute('data-chips-sig') !== chipsSig) {
          chipsSlot.setAttribute('data-chips-sig', chipsSig);
          chipsSlot.innerHTML = chipsInnerHtml;
          bindDragChipButtons(chipsSlot);
        }
        const praiseEl = dragElNow.querySelector('.bpraise');
        if (praiseEl) {
          const nextPraiseDisp = praiseTextClean ? '' : 'none';
          if (praiseEl.style.display !== nextPraiseDisp) praiseEl.style.display = nextPraiseDisp;
          if (praiseEl.textContent !== praiseTextClean) praiseEl.textContent = praiseTextClean;
        }
      }
      let activeImgReady = true;
      if (!useDesktopRig) {
        const slotNow = petBodyNow.querySelector('.pet-visual-slot');
        const tmpPet = document.createElement('div');
        tmpPet.innerHTML = mainVisualHtml;
        const nextWrap = tmpPet.firstElementChild;
        const nextImg = tmpPet.querySelector('img.pet-sprite');
        const curWrap = slotNow ? slotNow.firstElementChild : petBodyNow.querySelector(':scope > div:not(.pet-contact-shadow):not(.pet-visual-slot)');
        const curImg = petBodyNow.querySelector('img.pet-sprite');
        if (nextWrap && nextImg && curWrap && curImg && !curWrap.classList.contains('desktop-rig')) {
          if (curWrap.className !== nextWrap.className) curWrap.className = nextWrap.className;
          const spriteFileAttr = nextImg.getAttribute('data-sprite-file') || 'idle.webp';
          const fallbackUrl = '/sprites/' + spriteFileAttr;
          const rawNextSrc = nextImg.getAttribute('src') || '';
          const nextSrc = resolveDesktopSpriteUrl(rawNextSrc, fallbackUrl);
          const isFallbackNow = nextSrc === fallbackUrl && rawNextSrc !== fallbackUrl;
          const nextClass = nextImg.className + (isFallbackNow ? ' pet-sprite-fallback' : '');
          if (curImg.className !== nextClass) curImg.className = nextClass;
          curImg.dataset.spriteFile = spriteFileAttr;
          bindDesktopImgFallback(curImg);
          const prevSrc = curImg.dataset.src || curImg.getAttribute('src') || '';
          if (nextSrc && prevSrc !== nextSrc) {
            curImg.dataset.src = nextSrc;
            curImg.src = nextSrc;
          }
          if (!mavatarMode && nextSrc) {
            activeImgReady = (curImg.complete && curImg.naturalWidth > 0 && (curImg.dataset.src || '') === nextSrc)
              || ensureSpriteDecoded(nextSrc, fallbackUrl);
          }
          const nextMirror = (nextImg.style.transform || '').includes('scaleX(-1)') ? '1' : '0';
          curImg.dataset.mirror = nextMirror;
          const targetTf = ((nextMirror === '1' ? 'scaleX(-1) ' : '') + (staticFocus ? '' : lastCursorTf)).trim();
          if (curImg.style.transform !== targetTf) curImg.style.transform = targetTf;
          const curExtra = curWrap.querySelector('.zzz-overlay, .heart-overlay');
          const nextExtra = nextWrap.querySelector('.zzz-overlay, .heart-overlay');
          if ((curExtra ? curExtra.outerHTML : '') !== (nextExtra ? nextExtra.outerHTML : '')) {
            if (curExtra) curExtra.remove();
            if (nextExtra) curWrap.appendChild(nextExtra);
          }
        } else {
          if (slotNow) slotNow.innerHTML = mainVisualHtml;
          else petBodyNow.innerHTML = '<div class="pet-visual-slot" style="position:relative;width:100%;height:100%">' + mainVisualHtml + '</div>';
          const freshImg = petBodyNow.querySelector('img.pet-sprite');
          if (freshImg) {
            bindDesktopImgFallback(freshImg);
            const rawFreshSrc = freshImg.getAttribute('src') || '';
            const sf = freshImg.getAttribute('data-sprite-file') || 'idle.webp';
            const fbUrl = '/sprites/' + sf;
            const resolvedFresh = resolveDesktopSpriteUrl(rawFreshSrc, fbUrl);
            if (resolvedFresh && resolvedFresh !== rawFreshSrc) {
              freshImg.src = resolvedFresh;
              freshImg.classList.add('pet-sprite-fallback');
            }
            freshImg.dataset.src = resolvedFresh;
            if (!mavatarMode && resolvedFresh) {
              activeImgReady = (freshImg.complete && freshImg.naturalWidth > 0) || ensureSpriteDecoded(resolvedFresh, fbUrl);
            }
            const fm = (freshImg.style.transform || '').includes('scaleX(-1)') ? '1' : '0';
            freshImg.dataset.mirror = fm;
            freshImg.style.transform = ((fm === '1' ? 'scaleX(-1) ' : '') + (staticFocus ? '' : lastCursorTf)).trim();
          }
        }
      }
      syncDesktopMavatar(petBodyNow, mavatarMode, cfg.skin || 'default', {
        spriteReady: activeImgReady,
        isTyping,
        activity: overrideSprite === 'thinking.webp' ? 'thinking' : baseStatus,
        isDragging: isDraggingHost,
        headpat: aiActive ? false : headpat,
        peeking: isPeeking,
      });
      if (subSig !== lastSubKey) {
        lastSubKey = subSig;
        const oldChibis = petsRowNow.querySelector('.chibis');
        if (oldChibis) oldChibis.remove();
        if (chibisHtml) petsRowNow.insertAdjacentHTML('beforeend', chibisHtml);
      }
      if (sentinelUiSig !== lastSentinelUiSig) {
        lastSentinelUiSig = sentinelUiSig;
        const sentinelSlotNow = document.getElementById('sentinelSlot');
        if (sentinelSlotNow) {
          sentinelSlotNow.innerHTML = sentinelUiHtml;
          bindSentinelActions(sentinelSlotNow);
        }
      }
      if (pendingList.length > 0) {
        const stackNow = document.getElementById('approvalStack');
        if (stackNow) {
          for (const item of pendingList) {
            const cardEl = Array.from(stackNow.querySelectorAll('.conf-card')).find((el) => el.getAttribute('data-conf-id') === item.id);
            const timeEl = cardEl?.querySelector('.conf-time');
            const nextTime = (item.elapsedSec || 0) + 's';
            if (timeEl && timeEl.textContent !== nextTime) timeEl.textContent = nextTime;
          }
        }
      }
      syncDesktopStackHeight(pendingList.length);
      schedulePushHitRects(false);
      return;
    }
  }
  lastVisualKey = visualKey;
  lastSubKey = subSig;
  lastChatLogKey = chatLogKey;
  lastSentinelUiSig = sentinelUiSig;

  stageEl.innerHTML =
    '<div id="sentinelSlot">' + sentinelUiHtml + '</div>' +
    stackHtml +
    (chatOpen ? chatPanelHtml : bubbleHtml) +
    '<div class="pets-row">' +
      '<div class="main-wrap" id="petBody"><div class="pet-anim-stage"><div class="pet-visual-slot" style="position:relative;width:100%;height:100%">' + mainVisualHtml + '</div></div></div>' +
      chibisHtml +
    '</div>';

  const dragEl = document.getElementById('dragHandle');
  const petBody = document.getElementById('petBody');
  const initPetImg = petBody?.querySelector('img.pet-sprite');
  let initImgReady = true;
  if (initPetImg) {
    bindDesktopImgFallback(initPetImg);
    const rawInitSrc = initPetImg.getAttribute('src') || '';
    const sf = initPetImg.getAttribute('data-sprite-file') || 'idle.webp';
    const fbUrl = '/sprites/' + sf;
    const resolvedInit = resolveDesktopSpriteUrl(rawInitSrc, fbUrl);
    if (resolvedInit && resolvedInit !== rawInitSrc) {
      initPetImg.src = resolvedInit;
      initPetImg.classList.add('pet-sprite-fallback');
    }
    initPetImg.dataset.src = resolvedInit;
    if (!mavatarMode && resolvedInit) {
      initImgReady = (initPetImg.complete && initPetImg.naturalWidth > 0) || ensureSpriteDecoded(resolvedInit, fbUrl);
    }
    const im = (initPetImg.style.transform || '').includes('scaleX(-1)') ? '1' : '0';
    initPetImg.dataset.mirror = im;
    initPetImg.style.transform = ((im === '1' ? 'scaleX(-1) ' : '') + (staticFocus ? '' : lastCursorTf)).trim();
  }
  syncDesktopMavatar(petBody, mavatarMode, cfg.skin || 'default', {
    spriteReady: initImgReady,
    isTyping,
    activity: overrideSprite === 'thinking.webp' ? 'thinking' : baseStatus,
    isDragging: isDraggingHost,
    headpat: aiActive ? false : headpat,
    peeking: isPeeking,
  });
  bindSentinelActions(document.getElementById('sentinelSlot'));

  if (dragEl) {
    dragEl.addEventListener('mouseenter', () => {
      window.__gpAmbHover = true;
      desktopCelebrationCtrl.setHover(true);
    });
    dragEl.addEventListener('mouseleave', () => {
      window.__gpAmbHover = false;
      desktopCelebrationCtrl.setHover(false);
    });
    bindDragChipButtons(dragEl);
    const hideBtn = document.getElementById('btnHide');
    if (hideBtn) {
      hideBtn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
      hideBtn.addEventListener('mouseup', (e) => { e.stopPropagation(); });
      hideBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sendSettings({ displayMode: 'in_app' });
      });
    }
    let downPt = null;
    let dragStarted = false;
    const onDragHandleMove = (e) => {
      if (!downPt || dragStarted) return;
      if (Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) >= 5) {
        dragStarted = true;
        postHost({ type: 'drag' });
      }
    };
    const cleanupDragHandle = () => {
      window.removeEventListener('mousemove', onDragHandleMove);
      window.removeEventListener('mouseup', onDragHandleUp);
    };
    const onDragHandleUp = (e) => {
      cleanupDragHandle();
      if (dragStarted) {
        postHost({ type: 'dragEnd' });
      } else if (downPt && Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) < 5 && !isApproval && !isDraggingHost) {
        if (desktopCelebrationCtrl.isActive()) {
          desktopCelebrationCtrl.dismiss();
        } else {
          setChatOpen(true);
        }
      }
      downPt = null;
      dragStarted = false;
    };
    dragEl.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      if (isApproval) {
        requestFocusIde();
        return;
      }
      downPt = { x: e.clientX, y: e.clientY, t: Date.now() };
      dragStarted = false;
      window.addEventListener('mousemove', onDragHandleMove);
      window.addEventListener('mouseup', onDragHandleUp);
    });
  }
  if (petBody) {
    let petDownPt = null;
    let petDragStarted = false;
    const onPetMove = (e) => {
      if (!petDownPt || petDragStarted) return;
      if (Math.hypot(e.clientX - petDownPt.x, e.clientY - petDownPt.y) >= 5) {
        petDragStarted = true;
        if (petClickTimer) { clearTimeout(petClickTimer); petClickTimer = null; }
        postHost({ type: 'drag' });
      }
    };
    const onPetUp = (e) => {
      window.removeEventListener('mousemove', onPetMove);
      window.removeEventListener('mouseup', onPetUp);
      if (petDragStarted) {
        postHost({ type: 'dragEnd' });
      } else if (petDownPt && Math.hypot(e.clientX - petDownPt.x, e.clientY - petDownPt.y) < 5) {
        if (petClickTimer) clearTimeout(petClickTimer);
        petClickTimer = setTimeout(() => {
          petClickTimer = null;
          const nowClick = Date.now();
          if (isAiActiveNow(nowClick)) return;
          sound.unlock();
          sound.play('CHIME');
          pokeCombo = (nowClick - lastPokeAt < 3500) ? pokeCombo + 1 : 0;
          lastPokeAt = nowClick;
          if (lastState?.chatOnline && lastState?.settings?.ambientAiEnabled !== false && pokeCombo === 0) {
            triggerDesktopPokeJelly(true);
            setDesktopTransient('surprised.webp', '喵呜~突然戳人家干嘛呀 >///<', 6500, 'poke');
            apiFetch('/ambient/poke', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ kind: 'poke' }),
            }).catch(() => {});
            return;
          }
          const POKE_ACTIONS = [
            { sprite: 'drink.webp', text: '吨吨吨～补充一点赛博奶茶能量喵💧', dur: 3000, kind: 'poke', jelly: false, shy: false },
            { sprite: 'stretch.webp', text: '伸——个——大——懒——腰——✦', dur: 2800, kind: 'stretch', jelly: false, shy: false },
            { sprite: 'puffed.webp', text: '哼！再戳脸颊要鼓成小包子啦喵(｡•ˇ‸ˇ•｡)', dur: 2800, kind: 'poke', jelly: true, shy: true },
            { sprite: 'sulk.webp', text: '不理你了啦…除非摸摸头哄我喵！', dur: 3000, kind: 'poke', jelly: true, shy: false },
            { sprite: 'surprised.webp', text: '喵呜~突然戳人家干嘛呀～', dur: 2800, kind: 'poke', jelly: true, shy: true },
          ];
          const picked = POKE_ACTIONS[pokeCombo % POKE_ACTIONS.length];
          if (picked.jelly) triggerDesktopPokeJelly(picked.shy);
          setDesktopTransient(picked.sprite, picked.text, picked.dur, picked.kind);
        }, 220);
      }
      petDownPt = null;
      petDragStarted = false;
    };
    petBody.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      petDownPt = { x: e.clientX, y: e.clientY };
      petDragStarted = false;
      window.addEventListener('mousemove', onPetMove);
      window.addEventListener('mouseup', onPetUp);
    });
    petBody.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      if (petClickTimer) { clearTimeout(petClickTimer); petClickTimer = null; }
      if (petDragStarted || isDraggingHost) return;
      sound.play('PURR');
      clearTransientTimer();
      triggerDesktopPokeJelly(true);
      if (lastState?.main?.status === 'error' || desktopTempSprite === 'sulk.webp' || desktopTempSprite === 'puffed.webp') {
        setDesktopTransient('forgiven.webp', '好嘛…看在主人摸头哄我的份上，勉强原谅你喵♥', 3000, 'poke');
        apiFetch('/headpat', { method: 'POST' }).catch(() => {});
        return;
      }
      headpatUntil = Date.now() + 2800;
      transientTimer = setTimeout(() => {
        transientTimer = null;
        render(lastState, true);
      }, 2850);
      render(lastState, true);
      apiFetch('/headpat', { method: 'POST' }).then((r) => r.json()).then((s) => render(s)).catch(() => {});
    });
    petBody.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      collapsedBubble = !collapsedBubble;
      render(lastState, true);
    });
  }

  const stackEl = document.getElementById('approvalStack');
  if (stackEl) {
    if (stackEl.querySelector('.conf-act.allow.is-cooling')) {
      setTimeout(() => {
        document.querySelectorAll('#approvalStack .conf-act.allow.is-cooling').forEach((b) => b.classList.remove('is-cooling'));
      }, APPROVAL_APPEAR_GUARD_MS + 20);
    }
    stackEl.querySelectorAll('[data-conf-dis]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-conf-dis');
        if (cid) apiFetch('/confirmations/' + encodeURIComponent(cid) + '/dismiss', { method: 'POST' }).then((r) => r.json()).then((s) => render(s, true)).catch(() => {});
      });
    });
    stackEl.querySelectorAll('[data-conf-act]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-conf-id');
        const dec = btn.getAttribute('data-conf-act');
        const card = btn.closest('.conf-card');
        const wt = card?.getAttribute('data-conf-wt') || '';
        const pn = card?.getAttribute('data-conf-pn') || '';
        if (cid && dec) {
          const riskLevel = card?.getAttribute('data-risk') || 'low';
          const check = evaluateApprovalActionClick({
            confId: cid,
            decision: dec,
            riskLevel,
            nowMs: Date.now(),
            state: approvalGuardState,
          });
          if (!check.allowed) {
            if (check.reason === 'cooling') {
              btn.classList.add('is-cooling');
              setTimeout(() => {
                btn.classList.remove('is-cooling');
              }, (check.remainingMs || 200) + 20);
            } else if (check.reason === 'needs_arm') {
              const prevTxt = btn.textContent;
              btn.classList.add('is-armed');
              btn.textContent = '再点确认';
              const challengePromise = apiFetch('/confirmations/' + encodeURIComponent(cid) + '/action', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ decision: dec }),
              })
                .then((r) => r.json().catch(() => null))
                .then((data) => {
                  const nonce = typeof data?.confirmNonce === 'string' ? data.confirmNonce : '';
                  if (nonce) armedNonces.set(cid, nonce);
                  return nonce;
                })
                .catch(() => '');
              armedChallengePromises.set(cid, challengePromise);
              setTimeout(() => {
                if (Date.now() > (approvalGuardState.armedUntil.get(cid) || 0)) {
                  armedChallengePromises.delete(cid);
                  armedNonces.delete(cid);
                  if (!btn.disabled) {
                    btn.classList.remove('is-armed');
                    btn.textContent = prevTxt;
                  }
                }
              }, HIGH_RISK_ARM_WINDOW_MS + 30);
            }
            return;
          }
          btn.disabled = true;
          const payload = { decision: dec };
          if (riskLevel === 'high' && dec === 'allow') {
            const pendingChallenge = armedChallengePromises.get(cid);
            if (pendingChallenge) await pendingChallenge;
            payload.confirmNonce = armedNonces.get(cid) || '';
            armedChallengePromises.delete(cid);
            armedNonces.delete(cid);
          }
          apiFetch('/confirmations/' + encodeURIComponent(cid) + '/action', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })
            .then((r) => r.json().catch(() => null))
            .then((res) => {
              if (res?.acted) {
                sound.play(dec === 'allow' ? 'SPARKLE' : 'CHIME');
                const okMsg = dec === 'reject'
                  ? (res.mode === 'composer_reply'
                      ? '已退回方案，已发送反馈'
                      : '已拒绝：已点击「' + (res.label || '拒绝') + '」')
                  : (res.mode === 'composer_reply'
                      ? '已拍板：已在对应会话自动发送确认继续执行'
                      : '已拍板：已点击「' + (res.label || '确认') + '」');
                setDesktopTransient('happy.webp', okMsg, 3200);
                apiFetch('/state').then((sr) => sr.json()).then((s) => render(s, true)).catch(() => {});
              } else {
                btn.disabled = false;
                const reasonMap = {
                  editor_not_empty: '该会话输入框有未发草稿，已切过去防覆盖',
                  agent_running: '该会话仍在运行中，已切过去查看',
                  conv_link_not_found: '未在侧边栏找到该会话，已拉起编辑器窗口',
                  switch_timeout: '切换会话超时，已拉起编辑器窗口',
                  needs_feedback: '需要补充拒绝原因，已切到输入框',
                  submit_not_verified: '发送后未确认提交成功，已切过去供你确认',
                  high_risk_confirmation_required: '高危操作需二次点击确认',
                  approval_context_mismatch: '页面上的待审批内容已变化，已切过去供你核对',
                  already_in_flight: '该审批正在处理中，请稍候',
                };
                if (res?.error === 'already_resolved' || res?.error === 'not_found') {
                  setDesktopTransient('happy.webp', '这条确认已经处理过啦~', 2200);
                  apiFetch('/state').then((sr) => sr.json()).then((s) => render(s, true)).catch(() => {});
                } else if (res?.fallbackFocused) {
                  requestFocusIde(wt, pn);
                  const missMsg = reasonMap[res?.reason] || '未命中可点按钮，已切到对应会话供你确认';
                  setDesktopTransient('asking.webp', missMsg, 3600);
                } else if (res?.error === 'high_risk_confirmation_required') {
                  setDesktopTransient('asking.webp', reasonMap.high_risk_confirmation_required, 3200);
                } else {
                  requestFocusIde(wt, pn);
                  setDesktopTransient('asking.webp', '未命中快捷按钮，已拉起编辑器窗口', 3200);
                }
              }
            })
            .catch(() => {
              btn.disabled = false;
              requestFocusIde(wt, pn);
              setDesktopTransient('asking.webp', '连接状态中心失败，已拉起编辑器窗口', 3200);
            });
        }
      });
    });
    stackEl.querySelectorAll('[data-conf-focus]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        sound.unlock();
        sound.play('CHIME');
        const cid = btn.getAttribute('data-conf-id');
        const card = btn.closest('.conf-card');
        const wt = card?.getAttribute('data-conf-wt') || '';
        const pn = card?.getAttribute('data-conf-pn') || '';
        requestFocusIde(wt, pn);
        if (cid) {
          apiFetch('/confirmations/' + encodeURIComponent(cid) + '/focus', { method: 'POST' })
            .then((r) => r.json().catch(() => null))
            .then((res) => {
              if (res?.ok) {
                setDesktopTransient('', res.switched ? '已切到对应会话' : '已拉起 Antigravity 窗口', 2000);
              }
            })
            .catch(() => {});
        }
      });
    });
    stackEl.querySelectorAll('.conf-card').forEach((card) => {
      card.addEventListener('click', () => {
        sound.unlock();
        sound.play('CHIME');
        const cid = card.getAttribute('data-conf-id');
        const wt = card.getAttribute('data-conf-wt') || '';
        const pn = card.getAttribute('data-conf-pn') || '';
        requestFocusIde(wt, pn);
        if (cid) {
          apiFetch('/confirmations/' + encodeURIComponent(cid) + '/focus', { method: 'POST' })
            .then((r) => r.json().catch(() => null))
            .then((res) => {
              if (res?.ok) {
                setDesktopTransient('', res.switched ? '已切到对应会话' : '已拉起 Antigravity 窗口', 2000);
              }
            })
            .catch(() => {});
        }
      });
    });
    const btnDismissAll = document.getElementById('btnDismissAllConf');
    btnDismissAll?.addEventListener('mousedown', (e) => { e.stopPropagation(); });
    btnDismissAll?.addEventListener('click', (e) => {
      e.stopPropagation();
      apiFetch('/confirmations/dismiss-all', { method: 'POST' }).then((r) => r.json()).then((s) => render(s, true)).catch(() => {});
    });
  }
  syncDesktopStackHeight(pendingList.length);

  if (chatOpen) {
    const chatPanelEl = document.getElementById('chatPanel');
    if (chatPanelEl) {
      for (const evName of ['mousedown', 'click', 'dblclick', 'contextmenu']) {
        chatPanelEl.addEventListener(evName, (e) => { e.stopPropagation(); });
      }
    }
    document.getElementById('btnChatClose')?.addEventListener('click', (e) => { e.stopPropagation(); setChatOpen(false, false); });
    document.getElementById('btnChatNew')?.addEventListener('click', (e) => { e.stopPropagation(); createNewSession(); });
    const sel = document.getElementById('chatSessSel');
    if (sel) sel.addEventListener('change', (e) => loadSession(e.target.value));
    const inp = document.getElementById('chatInput');
    if (inp) {
      inp.addEventListener('input', (e) => { chatDraftText = e.target.value; });
      inp.addEventListener('compositionstart', () => { isComposingChat = true; });
      inp.addEventListener('compositionend', (e) => {
        isComposingChat = false;
        chatDraftText = e.target.value;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.isComposing || isComposingChat || e.keyCode === 229)) {
          e.preventDefault();
        }
      });
    }
    const form = document.getElementById('chatForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isComposingChat) return;
        const v = document.getElementById('chatInput')?.value || '';
        sendChatMessage(v);
      });
    }
    const resGrip = document.getElementById('chatResize');
    if (resGrip) {
      resGrip.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const sx = e.clientX;
        const sy = e.clientY;
        const sw = panelW;
        const sh = panelH;
        const onMove = (me) => {
          panelW = Math.max(260, Math.min(410, Math.round(sw + (me.clientX - sx))));
          panelH = Math.max(190, Math.min(330, Math.round(sh - (me.clientY - sy))));
          const p = document.getElementById('chatPanel');
          if (p) {
            p.style.width = panelW + 'px';
            p.style.height = panelH + 'px';
          }
        };
        const onUp = () => {
          window.removeEventListener('mousemove', onMove);
          window.removeEventListener('mouseup', onUp);
          try { localStorage.setItem('gp_desktop_chat_size', JSON.stringify({ w: panelW, h: panelH })); } catch {}
          postHost({ type: 'chatOpen', open: true, panelHeight: panelH });
          pushHitRects();
        };
        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseup', onUp);
      });
    }
  }

  requestAnimationFrame(pushHitRects);
}

window.addEventListener('mouseup', () => {
  forceReleaseDesktopDrag(true);
});

apiFetch('/state').then((r) => r.json()).then((s) => render(s, true)).catch(() => {});
const tokParam = getHubToken() ? ('?token=' + encodeURIComponent(getHubToken())) : '';
const es = new EventSource('/events' + tokParam);
es.onmessage = (ev) => {
  try { render(JSON.parse(ev.data)); } catch {}
};
es.addEventListener('focusIde', (ev) => {
  try {
    const data = JSON.parse(ev.data || '{}');
    requestFocusIde(data.windowTitle || '', data.projectName || '', { fromSse: true });
  } catch {}
});
es.addEventListener('quit', () => {
  postHost({ type: 'quit' });
});
es.addEventListener('reload', () => {
  location.reload();
});
scheduleAmbient();
