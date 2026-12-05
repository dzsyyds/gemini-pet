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
} from './shared/sentinel-badges.js';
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
let headpatUntil = 0;
let collapsedBubble = false;
let isPeeking = false;
let currentScale = 1.0;
let desktopPose = '';
let desktopTempSprite = '';
let desktopTempText = '';
let desktopTempUntil = 0;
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

function clearTransientTimer() {
  if (transientTimer) {
    clearTimeout(transientTimer);
    transientTimer = null;
  }
}

function setDesktopTransient(sprite, text, durationMs = 3600) {
  clearTransientTimer();
  const safeDur = Math.max(600, Number(durationMs) || 3600);
  desktopTempSprite = sprite;
  desktopTempText = text;
  desktopTempUntil = Date.now() + safeDur;
  headpatUntil = 0;
  render(lastState, true);
  transientTimer = setTimeout(() => {
    transientTimer = null;
    if (Date.now() >= desktopTempUntil - 25) {
      desktopTempSprite = '';
      desktopTempText = '';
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

function pushHitRects() {
  const rects = [];
  const dpr = Math.max(1, Number(window.devicePixelRatio) || 1);
  const stageHovered = Boolean(stageEl && stageEl.matches(':hover'));
  for (const sel of ['#approvalStack', '#dragHandle', '#chatPanel', '#petBody', '.toolbar', '.chibis']) {
    const el = document.querySelector(sel);
    if (!el) continue;
    if (sel === '.toolbar') {
      const op = parseFloat(getComputedStyle(el).opacity || '0');
      if (!stageHovered && op < 0.05) continue;
    }
    const r = el.getBoundingClientRect();
    if (Number.isFinite(r.left) && Number.isFinite(r.top) && r.width > 0 && r.height > 0) {
      rects.push({
        x: Math.round((r.left - 4) * dpr),
        y: Math.round((r.top - 4) * dpr),
        w: Math.round((r.width + 8) * dpr),
        h: Math.round((r.height + 8) * dpr),
      });
    }
  }
  for (const el of document.querySelectorAll('#sentinelSlot .gp-sentinel-pill, #sentinelSlot .gp-debrief-card')) {
    const r = el.getBoundingClientRect();
    if (Number.isFinite(r.left) && Number.isFinite(r.top) && r.width > 0 && r.height > 0) {
      rects.push({
        x: Math.round((r.left - 4) * dpr),
        y: Math.round((r.top - 4) * dpr),
        w: Math.round((r.width + 8) * dpr),
        h: Math.round((r.height + 8) * dpr),
      });
    }
  }
  postHost({ type: 'hitRects', rects });
}

if (stageEl) {
  stageEl.addEventListener('mouseenter', () => requestAnimationFrame(pushHitRects));
  stageEl.addEventListener('mouseleave', () => requestAnimationFrame(pushHitRects));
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
  if (ambientExpireTimer) { clearTimeout(ambientExpireTimer); ambientExpireTimer = null; }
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
  if (body && !isDraggingHost) {
    body.innerHTML = renderMainGeminiImg(
      main.status,
      aiActive ? false : headpat,
      resolveSrc,
      isPeeking,
      subs.length > 0,
      overrideSprite
    );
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

if (window.chrome && window.chrome.webview) {
  window.chrome.webview.addEventListener('message', (ev) => {
    try {
      const msg = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
      if (msg && msg.type === 'cursor') {
        const tx = Number(msg.dx || 0) * 1.4;
        const ty = Number(msg.dy || 0) * 1.2;
        const rot = Number(msg.dx || 0) * 0.9;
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
      } else if (msg && msg.type === 'dragState') {
        const nextDrag = Boolean(msg.dragging);
        const sq = nextDrag && ((Date.now() % 1050) > 560);
        if (nextDrag && !isDraggingHost) sound.play('BOING');
        if (nextDrag !== isDraggingHost || sq !== rigSquint) {
          isDraggingHost = nextDrag;
          rigSquint = sq;
          render(lastState, true);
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
        }
      }
    } catch {}
  });
}

function forceReleaseDesktopDrag(notifyHost = true) {
  if (!isDraggingHost && !rigSquint) return;
  isDraggingHost = false;
  rigSquint = false;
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
    : isTyping
    ? 'typing-bongo.webp'
    : isYawning
    ? 'yawn.webp'
    : (desktopPose === 'loaf' ? 'loaf.webp' : desktopPose === 'float' ? 'float.webp' : '');
  const sentinelBadgeState = buildSentinelBadgeState(state);
  const sentinelUiSig = sentinelBadgeState.digest + '|' + (debriefExpanded ? '1' : '0');
  const key = JSON.stringify({
    h: headpat, pk: isPeeking, c: collapsedBubble, ov: overrideSprite, dp: desktopPose, bs: baseStatus,
    dg: isDraggingHost, sq: rigSquint, tp: isTyping, yn: isYawning, sf: staticFocus, sk: cfg.skin || 'default',
    co: chatOpen, cw: chatWaiting, am: aiMoodSprite, au: aiMoodUntil > nowTs,
    cm: chatMessages.length, cs: chatStreamText,
    as: activeSessionId, pw: panelW, ph: panelH,
    m: state.main, s: state.subagents, p: cfg.praiseMode, af: state.affinity?.label,
    on: state.chatOnline, tn: cfg.tonePreset, pc: pendingList.map((x) => x.id + ':' + x.remindCount + ':' + x.canQuickAction),
    ab: activeAmbient ? activeAmbient.id : '', sn: sentinelUiSig,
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
    ? (STATUS_LABELS[baseStatus] || '等待审批')
    : aiActive
    ? (chatWaiting ? '思考回复中' : 'AI 对话中')
    : isTyping
    ? '一起敲代码'
    : (STATUS_LABELS[hasDesktopTempSprite ? (desktopTempSprite.replace('.webp', '')) : (desktopPose || baseStatus)] || STATUS_LABELS[baseStatus] || baseStatus || '待机');
  const bubbleMsg = isDraggingHost
    ? (rigSquint ? '呜哇哇快放手嘛＞﹏＜（小脚乱蹬中）' : '被主人提溜起来啦喵！快放我回去～💦')
    : aiActive
    ? (chatWaiting ? '正在认真思考主人的问题喵…' : (aiMoodText || main.actionText))
    : headpat
    ? (state.memory?.quip || '呼噜噜…再摸一下喵～')
    : hasDesktopTempMsg
    ? desktopTempText
    : activeAmbient
    ? activeAmbient.text
    : isTyping
    ? '哒哒哒…陪主人一起飞速敲代码中✦'
    : (desktopPose === 'loaf' ? '趴在桌面上暖呼呼地打盹喵～' : desktopPose === 'float' ? '反重力悬浮中～' : main.actionText);

  const useDesktopRig = isDraggingHost && (!cfg.skin || cfg.skin === 'default');
  const mainVisualHtml = useDesktopRig
    ? '<div class="desktop-rig">' +
        '<img class="desktop-rig-tail" src="' + escHtml(resolveSrc('rig-tail.webp')) + '" />' +
        '<img class="desktop-rig-legl" src="' + escHtml(resolveSrc('rig-leg-l.webp')) + '" />' +
        '<img class="desktop-rig-legr" src="' + escHtml(resolveSrc('rig-leg-r.webp')) + '" />' +
        '<img class="desktop-rig-body" src="' + escHtml(resolveSrc(rigSquint ? 'rig-body-squint.webp' : 'rig-body.webp')) + '" />' +
      '</div>'
    : renderMainGeminiImg(baseStatus, aiActive ? false : headpat, resolveSrc, isPeeking, subs.length > 0, isDraggingHost ? 'float.webp' : overrideSprite);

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

  const chipsHtml = activeAmbient && Array.isArray(activeAmbient.chips) && activeAmbient.chips.length
    ? '<div class="desk-chips">' + activeAmbient.chips.map((ch) => (
        '<button type="button" class="desk-chip" data-amb-id="' + escHtml(activeAmbient.id) + '" data-amb-label="' + escHtml(ch.label) + '" data-amb-intent="' + escHtml(ch.intent || ch.label) + '">' + escHtml(ch.label) + '</button>'
      )).join('') + '</div>'
    : '';

  const cleanBubbleMsg = stripSparkle(bubbleMsg);
  const bubbleHtml = (collapsedBubble && !isApproval && !isDraggingHost && !hasDesktopTemp && !activeAmbient)
    ? ''
    : '<div class="bubble' + (isApproval ? ' approval-warn' : '') + '" id="dragHandle">' +
        '<div class="bhead"><span class="pill"><span class="pill-dot"></span>' + escHtml(label) + '</span>' +
        (isApproval ? '<span class="subcount">点击拉起窗口</span>' : subs.length ? '<span class="subcount">子代理×' + subs.length + '</span>' : '<span class="subcount">点击聊天</span>') +
        '</div>' +
        '<div class="btext" id="bubbleClick" title="' + escHtml(cleanBubbleMsg) + '">' + escHtml(cleanBubbleMsg) + '</div>' +
        chipsHtml +
        (main.praiseLine && !activeAmbient ? '<div class="bpraise">' + escHtml(stripSparkle(main.praiseLine)) + '</div>' : '') +
      '</div>';

  syncApprovalFirstSeen(pendingList, nowTs, approvalGuardState);
  const stackHtml = renderApprovalStackHtml({
    surface: 'desktop',
    items: pendingList,
    maxVisible: 4,
    guardState: approvalGuardState,
    nowMs: nowTs,
  });

  const sentinelUiHtml =
    renderSentinelBadgesHtml({ surface: 'desktop', state }) +
    renderDebriefCardHtml({ surface: 'desktop', state, expanded: debriefExpanded });

  function bindSentinelActions(root) {
    if (!root) return;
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
    showBubble: Boolean(bubbleHtml), hasChips: Boolean(chipsHtml), abId: chipsHtml ? (activeAmbient?.id || '') : '',
    hasPraise: Boolean(main.praiseLine && !activeAmbient),
    pc: pendingList.map((x) => x.id + ':' + x.remindCount + ':' + x.canQuickAction),
    isApproval,
  });

  if (visualKey === lastVisualKey) {
    const petsRowNow = stageEl.querySelector('.pets-row');
    const petBodyNow = document.getElementById('petBody');
    const dragElNow = document.getElementById('dragHandle');
    const chatPanelNow = document.getElementById('chatPanel');
    const canPartial = petsRowNow && petBodyNow && (chatOpen ? Boolean(chatPanelNow) : (!bubbleHtml || Boolean(dragElNow)));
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
        const btextEl = dragElNow.querySelector('.btext');
        if (btextEl && btextEl.textContent !== cleanBubbleMsg) {
          btextEl.textContent = cleanBubbleMsg;
          btextEl.title = cleanBubbleMsg;
        }
        const pillEl = dragElNow.querySelector('.pill');
        if (pillEl) {
          const dotEl = pillEl.querySelector('.pill-dot');
          if (dotEl && pillEl.lastChild && pillEl.lastChild.nodeType === 3 && pillEl.lastChild.nodeValue !== label) {
            pillEl.lastChild.nodeValue = label;
          }
        }
        const subCntEl = dragElNow.querySelector('.subcount');
        const nextSubCnt = isApproval ? '点击拉起窗口' : subs.length ? ('子代理×' + subs.length) : '点击聊天';
        if (subCntEl && subCntEl.textContent !== nextSubCnt) subCntEl.textContent = nextSubCnt;
        const praiseEl = dragElNow.querySelector('.bpraise');
        if (praiseEl && main.praiseLine && !activeAmbient) {
          const nextPraise = String(main.praiseLine).replace(/\s*✦+/g, '').trim();
          if (praiseEl.textContent !== nextPraise) praiseEl.textContent = nextPraise;
        }
      }
      if (!useDesktopRig) {
        const tmpPet = document.createElement('div');
        tmpPet.innerHTML = mainVisualHtml;
        const nextWrap = tmpPet.firstElementChild;
        const nextImg = tmpPet.querySelector('img.pet-sprite');
        const curWrap = petBodyNow.firstElementChild;
        const curImg = petBodyNow.querySelector('img.pet-sprite');
        if (nextWrap && nextImg && curWrap && curImg && !curWrap.classList.contains('desktop-rig')) {
          if (curWrap.className !== nextWrap.className) curWrap.className = nextWrap.className;
          const nextSrc = nextImg.getAttribute('src') || '';
          const prevSrc = curImg.dataset.src || curImg.getAttribute('src') || '';
          if (nextSrc && prevSrc !== nextSrc) {
            curImg.dataset.src = nextSrc;
            curImg.src = nextSrc;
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
          petBodyNow.innerHTML = mainVisualHtml;
          const freshImg = petBodyNow.querySelector('img.pet-sprite');
          if (freshImg) {
            freshImg.dataset.src = freshImg.getAttribute('src') || '';
            const fm = (freshImg.style.transform || '').includes('scaleX(-1)') ? '1' : '0';
            freshImg.dataset.mirror = fm;
            freshImg.style.transform = ((fm === '1' ? 'scaleX(-1) ' : '') + (staticFocus ? '' : lastCursorTf)).trim();
          }
        }
      }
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
      requestAnimationFrame(pushHitRects);
      return;
    }
  }
  lastVisualKey = visualKey;
  lastSubKey = subSig;
  lastChatLogKey = chatLogKey;
  lastSentinelUiSig = sentinelUiSig;

  stageEl.innerHTML =
    '<div class="toolbar">' +
      '<button class="tbtn" id="btnToggleChat" title="展开/收起对话 (Alt+C)" aria-label="展开/收起对话">' +
        '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
          '<path d="M3 4.5C3 3.67 3.67 3 4.5 3h7C12.33 3 13 3.67 13 4.5v5c0 .83-.67 1.5-1.5 1.5H7L4.2 13.1c-.4.3-.95.01-.95-.49V11H4.5C3.67 11 3 10.33 3 9.5v-5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>' +
        '</svg>' +
      '</button>' +
      '<button class="tbtn" id="btnHide" title="隐藏桌面桌宠" aria-label="隐藏桌面桌宠">✕</button>' +
    '</div>' +
    '<div id="sentinelSlot">' + sentinelUiHtml + '</div>' +
    stackHtml +
    (chatOpen ? chatPanelHtml : bubbleHtml) +
    '<div class="pets-row">' +
      '<div class="main-wrap" id="petBody">' + mainVisualHtml + '</div>' +
      chibisHtml +
    '</div>';

  const dragEl = document.getElementById('dragHandle');
  const petBody = document.getElementById('petBody');
  bindSentinelActions(document.getElementById('sentinelSlot'));
  const initPetImg = petBody?.querySelector('img.pet-sprite');
  if (initPetImg) {
    initPetImg.dataset.src = initPetImg.getAttribute('src') || '';
    const im = (initPetImg.style.transform || '').includes('scaleX(-1)') ? '1' : '0';
    initPetImg.dataset.mirror = im;
    initPetImg.style.transform = ((im === '1' ? 'scaleX(-1) ' : '') + (staticFocus ? '' : lastCursorTf)).trim();
  }

  if (dragEl) {
    dragEl.addEventListener('mouseenter', () => { window.__gpAmbHover = true; });
    dragEl.addEventListener('mouseleave', () => { window.__gpAmbHover = false; });
    dragEl.querySelectorAll('.desk-chip').forEach((chipBtn) => {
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
        setChatOpen(true);
      }
      downPt = null;
      dragStarted = false;
    };
    dragEl.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      if (isApproval) {
        postHost({ type: 'focusIde' });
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
            setDesktopTransient('thinking.webp', '嗯？主人找我呀…', 6500);
            apiFetch('/ambient/poke', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ kind: 'poke' }),
            }).catch(() => {});
            return;
          }
          const POKE_ACTIONS = [
            { sprite: 'drink.webp', text: '吨吨吨～补充一点赛博奶茶能量喵💧', dur: 3000 },
            { sprite: 'stretch.webp', text: '伸——个——大——懒——腰——✦', dur: 2800 },
            { sprite: 'puffed.webp', text: '哼！再戳脸颊要鼓成小包子啦喵(｡•ˇ‸ˇ•｡)', dur: 2800 },
            { sprite: 'sulk.webp', text: '不理你了啦…除非摸摸头哄我喵！', dur: 3000 },
            { sprite: 'surprised.webp', text: '喵！？干嘛突然偷袭戳我呀～', dur: 2400 },
          ];
          const picked = POKE_ACTIONS[pokeCombo % POKE_ACTIONS.length];
          setDesktopTransient(picked.sprite, picked.text, picked.dur);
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
      if (lastState?.main?.status === 'error' || desktopTempSprite === 'sulk.webp' || desktopTempSprite === 'puffed.webp') {
        setDesktopTransient('forgiven.webp', '好嘛…看在主人摸头哄我的份上，勉强原谅你喵♥', 3000);
        apiFetch('/headpat', { method: 'POST' }).catch(() => {});
        return;
      }
      headpatUntil = Date.now() + 2600;
      transientTimer = setTimeout(() => {
        transientTimer = null;
        render(lastState, true);
      }, 2650);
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

  document.getElementById('btnToggleChat')?.addEventListener('click', () => setChatOpen(!chatOpen));
  document.getElementById('btnHide')?.addEventListener('click', () => sendSettings({ displayMode: 'in_app' }));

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
      btn.addEventListener('click', (e) => {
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
            if (check.reason === 'needs_arm') {
              const prevTxt = btn.textContent;
              btn.classList.add('is-armed');
              btn.textContent = '再点确认';
              setTimeout(() => {
                if (btn.disabled) return;
                if (Date.now() > (approvalGuardState.armedUntil.get(cid) || 0)) {
                  btn.classList.remove('is-armed');
                  btn.textContent = prevTxt;
                }
              }, HIGH_RISK_ARM_WINDOW_MS + 30);
            }
            return;
          }
          btn.disabled = true;
          apiFetch('/confirmations/' + encodeURIComponent(cid) + '/action', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ decision: dec }),
          })
            .then((r) => r.json().catch(() => null))
            .then((res) => {
              if (res?.acted) {
                sound.play(dec === 'allow' ? 'SPARKLE' : 'CHIME');
                apiFetch('/state').then((sr) => sr.json()).then((s) => render(s, true)).catch(() => {});
              } else {
                btn.disabled = false;
                if (res?.fallbackFocused) {
                  postHost({ type: 'focusIde', windowTitle: wt, projectName: pn });
                  setDesktopTransient('asking.webp', '未命中可点按钮，已为你拉起编辑器窗口确认喵~', 3200);
                }
              }
            })
            .catch(() => {
              btn.disabled = false;
            });
        }
      });
    });
    stackEl.querySelectorAll('[data-conf-focus]').forEach((btn) => {
      btn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-conf-id');
        const card = btn.closest('.conf-card');
        const wt = card?.getAttribute('data-conf-wt') || '';
        const pn = card?.getAttribute('data-conf-pn') || '';
        if (cid) apiFetch('/confirmations/' + encodeURIComponent(cid) + '/focus', { method: 'POST' }).catch(() => {});
        postHost({ type: 'focusIde', windowTitle: wt, projectName: pn });
      });
    });
    stackEl.querySelectorAll('.conf-card').forEach((card) => {
      card.addEventListener('click', () => {
        const cid = card.getAttribute('data-conf-id');
        const wt = card.getAttribute('data-conf-wt') || '';
        const pn = card.getAttribute('data-conf-pn') || '';
        if (cid) apiFetch('/confirmations/' + encodeURIComponent(cid) + '/focus', { method: 'POST' }).catch(() => {});
        postHost({ type: 'focusIde', windowTitle: wt, projectName: pn });
      });
    });
    const btnDismissAll = document.getElementById('btnDismissAllConf');
    btnDismissAll?.addEventListener('mousedown', (e) => { e.stopPropagation(); });
    btnDismissAll?.addEventListener('click', (e) => {
      e.stopPropagation();
      apiFetch('/confirmations/dismiss-all', { method: 'POST' }).then((r) => r.json()).then((s) => render(s, true)).catch(() => {});
    });
  }
  const stackH = stackEl ? Math.ceil(stackEl.getBoundingClientRect().height) : 0;
  if (window.__gpLastStackH !== stackH || window.__gpLastStackCnt !== pendingList.length) {
    window.__gpLastStackH = stackH;
    window.__gpLastStackCnt = pendingList.length;
    postHost({ type: 'stackState', count: pendingList.length, height: stackH });
  }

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
    postHost({ type: 'focusIde', windowTitle: data.windowTitle || '', projectName: data.projectName || '' });
  } catch {}
});
es.addEventListener('quit', () => {
  postHost({ type: 'quit' });
});
es.addEventListener('reload', () => {
  location.reload();
});
scheduleAmbient();
