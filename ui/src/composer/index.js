import { STYLE_ID, COMPOSER_CSS } from './styles.js';
import {
  SETTINGS_SEC_ID,
  findComposerAnchor,
  getInputBoxForAnchor,
  isSettingsDialogOpen,
  fetchIdeQuotaMetrics,
  probePageConfirmationTelemetry,
  tryClickVisibleApprovalButton,
} from './ag-adapter.js';
import { createPixelProps } from './pixel-props.js';
import { createRigPhysics } from './rig-physics.js';
import { createSettingsPanel } from './settings-panel.js';
import { applySkinTokens } from '../skin-tokens.js';
import { createSoundSynth } from '../sound.js';
import {
  getNextAmbientDelayMs,
  canTriggerAmbient,
  AMBIENT_POOLS,
  pickAmbientLineAndPose,
} from '../companion.js';
import { COMPOSER_VERSION } from './version.js';

const STATUS_LABELS = {
  idle: '待机摸鱼', bored: '无聊晃悠', sleeping: '打盹休眠',
  thinking: '思考规划', reading: '阅读资料', writing: '编写代码',
  terminal: '运行终端', searching: '联网检索', browser: '操控网页',
  delegating: '指挥子代理', celebrating: '庆祝胜利', praising: '摸头夸夸',
  waiting: '等你回应', waiting_approval: '等待审批', error: '遇到异常',
  loaf: '趴着晒太阳', floating: '反重力浮空', dragged: '被拎起来啦',
  dizzy: '眩晕星云', redhot: '炸毛红温', coaxed: '顺毛哄好',
  drink: '补充能量', stretch: '伸懒腰中', listening: '认真听打字',
  tired: '额度告急',
};

const MAIN_MAP = {
  idle: 'idle.webp', bored: 'hum.webp', sleeping: 'sleeping.webp',
  thinking: 'thinking.webp', reading: 'reading.webp', writing: 'typing-bongo.webp',
  terminal: 'running.webp', searching: 'searching.webp', browser: 'searching.webp',
  delegating: 'delegating.webp', celebrating: 'celebrate-confetti.webp', praising: 'happy.webp',
  waiting: 'asking.webp', waiting_approval: 'approval-wave.webp', error: 'oops.webp',
  vision: 'vision-peek.webp', pomodoro: 'pomodoro-tea.webp',
  loaf: 'loaf.webp', floating: 'float.webp', dizzy: 'dizzy.webp',
  redhot: 'redhot.webp', coaxed: 'coaxed.webp', forgiven: 'forgiven.webp',
  puffed: 'puffed.webp', sulk: 'sulk.webp', yawn: 'yawn.webp',
  drink: 'drink.webp', stretch: 'stretch.webp', listening: 'listening.webp',
  surprised: 'surprised.webp', tired: 'tired.webp', compact: 'compact.webp',
  dangle1: 'dangle-1.webp', dangle2: 'dangle-2.webp',
};

const CHIBI_MAP = {
  idle: 'chibi/f0.webp', celebrating: 'chibi/f1.webp', praised: 'chibi/f16.webp',
  sleeping: 'chibi/f2.webp', terminal: 'chibi/f4.webp', reading: 'chibi/f7.webp',
  thinking: 'chibi/f8.webp', writing: 'chibi/f10.webp', delegating: 'chibi/f11.webp',
  searching: 'chibi/f13.webp', browser: 'chibi/f13.webp', waiting: 'chibi/f0.webp',
  error: 'chibi/f15.webp', loaf: 'chibi/f19.webp',
};

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtResetMs(ms) {
  if (!(ms > 0) || !Number.isFinite(ms)) return '即将刷新';
  const s = Math.max(1, Math.round(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return d ? (d + 'd' + h + 'h') : h ? (h + 'h' + m + 'm') : (Math.max(1, m) + 'm');
}

export function mountComposerPet(spritesMap, initialState) {
  try {
    if (window.__geminiComposerPet && window.__geminiComposerPet.version === COMPOSER_VERSION) {
      window.__geminiComposerPet.setState(initialState);
      return 'already-mounted';
    }
    try { window.__geminiComposerPet?.destroy?.(); } catch {}
    try {
      document.querySelectorAll('#ag-gemini-pet-dock').forEach((el) => {
        el.removeAttribute('data-gp-live');
        el.remove();
      });
    } catch {}

    const INSTANCE_ID = 'gp-' + Math.random().toString(36).slice(2) + '-' + Date.now();
    window.__geminiComposerPetInst = INSTANCE_ID;
    const isAlive = () => window.__geminiComposerPetInst === INSTANCE_ID;

    const SPRITES = spritesMap || {};
    const preloadCache = [];
    setTimeout(() => {
      try {
        for (const u of Object.values(SPRITES)) {
          const im = new Image();
          im.src = u;
          if (typeof im.decode === 'function') im.decode().catch(() => {});
          preloadCache.push(im);
        }
      } catch {}
    }, 80);

    let stEl = document.getElementById(STYLE_ID);
    if (!stEl) {
      stEl = document.createElement('style');
      stEl.id = STYLE_ID;
      document.head.appendChild(stEl);
    }
    stEl.textContent = COMPOSER_CSS;

    const dock = document.createElement('div');
    dock.id = 'ag-gemini-pet-dock';
    dock.setAttribute('data-ag-no-i18n', '');
    dock.setAttribute('data-ag-owned', '1');
    dock.setAttribute('data-gp-live', '1');
    dock.setAttribute('data-gp-inst', INSTANCE_ID);

    const toastEl = document.createElement('div');
    toastEl.className = 'gp-toast';
    toastEl.style.display = 'none';
    toastEl.innerHTML =
      '<div class="gp-toast-row">' +
        '<span class="gp-toast-dot"></span>' +
        '<span class="gp-toast-txt"></span>' +
      '</div>';
    const toastTxtEl = toastEl.querySelector('.gp-toast-txt');

    const stageEl = document.createElement('div');
    stageEl.className = 'gp-stage';

    const chibisWrapEl = document.createElement('div');
    chibisWrapEl.className = 'gp-chibis';
    chibisWrapEl.style.display = 'none';

    const mainEl = document.createElement('div');
    mainEl.className = 'gp-main';
    mainEl.title = '按住拖拽(松手自然下落 · 摇晃会晕) · 单击趣味动作 · 双击摸头 · 右键切换趴着/站立';

    const shadowEl = document.createElement('div');
    shadowEl.className = 'gp-shadow';

    const mainImgEl = document.createElement('img');
    mainImgEl.alt = 'Gemini 娘';

    const rigEl = document.createElement('div');
    rigEl.className = 'gp-rig';
    rigEl.style.display = 'none';
    const rigTailEl = document.createElement('img');
    rigTailEl.className = 'gp-rig-tail';
    const rigLegLEl = document.createElement('img');
    rigLegLEl.className = 'gp-rig-legl';
    const rigLegREl = document.createElement('img');
    rigLegREl.className = 'gp-rig-legr';
    const rigBodyEl = document.createElement('img');
    rigBodyEl.className = 'gp-rig-body';
    rigEl.appendChild(rigTailEl);
    rigEl.appendChild(rigLegLEl);
    rigEl.appendChild(rigLegREl);
    rigEl.appendChild(rigBodyEl);

    const propsEl = createPixelProps({
      onHop: () => {
        sound.play('CHIME');
        sendCmd({ type: 'interaction', kind: 'props' });
        setTempReaction('happy', '像素小伙伴和小仙人掌也在输入框陪着主人喵✦', 2400, '✦');
      },
    });

    const stackEl = document.createElement('div');
    stackEl.className = 'gp-stack';
    stackEl.style.display = 'none';

    const SEND_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    const chatPopEl = document.createElement('div');
    chatPopEl.className = 'gp-chat-pop';
    chatPopEl.style.display = 'none';
    chatPopEl.innerHTML =
      '<div class="gp-chat-head">' +
        '<span class="gp-chat-title"><span class="gp-chat-dot"></span><span class="gp-chat-name">原版猫娘</span><span class="gp-chat-aff"></span></span>' +
        '<button type="button" class="gp-chat-close" title="收起 (Esc)" aria-label="收起">×</button>' +
      '</div>' +
      '<div class="gp-chat-body">点我聊聊近况，或直接输入 <code class="gp-cmd">/pat</code> <code class="gp-cmd">/loaf</code> <code class="gp-cmd">/sleep</code></div>' +
      '<form class="gp-chat-form">' +
        '<input class="gp-chat-input" type="text" placeholder="跟 Gemini 娘说点啥..." />' +
        '<button class="gp-chat-send" type="submit" title="发送" aria-label="发送">' + SEND_ICON_SVG + '</button>' +
      '</form>';
    const chatPopNameEl = chatPopEl.querySelector('.gp-chat-name');
    const chatPopAffEl = chatPopEl.querySelector('.gp-chat-aff');
    const chatPopBodyEl = chatPopEl.querySelector('.gp-chat-body');
    const chatPopInputEl = chatPopEl.querySelector('.gp-chat-input');
    const chatPopFormEl = chatPopEl.querySelector('.gp-chat-form');
    const chatPopSendEl = chatPopEl.querySelector('.gp-chat-send');
    for (const evName of ['mousedown', 'click', 'dblclick', 'contextmenu']) {
      chatPopEl.addEventListener(evName, (e) => { e.stopPropagation(); });
    }
    chatPopEl.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !e.isComposing && chatPopOpen) {
        e.preventDefault();
        e.stopPropagation();
        setChatPopOpen(false);
      }
    });

    function syncChatPopAccent() {
      const sk = currentState?.settings?.skin || 'default';
      const tok = applySkinTokens(chatPopEl, sk, false);
      toastEl.style.setProperty('--pet-accent', tok.accent);
    }
    function syncSendReady() {
      if (!chatPopSendEl) return;
      const ready = Boolean(String(chatPopInputEl?.value || '').trim()) && !chatWaiting;
      chatPopSendEl.classList.toggle('is-ready', ready);
    }
    chatPopInputEl?.addEventListener('input', syncSendReady);

    const fxEl = document.createElement('span');
    fxEl.className = 'gp-fx';
    fxEl.style.display = 'none';
    const toastChipsEl = document.createElement('div');
    toastChipsEl.className = 'gp-chips';
    toastChipsEl.style.display = 'none';
    toastEl.appendChild(toastChipsEl);
    let ambHover = false;
    let lastAmbientBubbleId = '';
    let lastCompactId = '';
    let ambExpireTimer = null;
    toastEl.addEventListener('mouseenter', () => { ambHover = true; });
    toastEl.addEventListener('mouseleave', () => { ambHover = false; });

    mainEl.appendChild(shadowEl);
    mainEl.appendChild(mainImgEl);
    mainEl.appendChild(rigEl);
    mainEl.appendChild(fxEl);
    stageEl.appendChild(chibisWrapEl);
    stageEl.appendChild(propsEl);
    stageEl.appendChild(mainEl);
    dock.appendChild(stackEl);
    dock.appendChild(chatPopEl);
    dock.appendChild(toastEl);
    dock.appendChild(stageEl);

    let lastMainFile = '';
    let lastChibisSig = '';
    let lastStackSig = '';
    const seenConfs = new Map();
    let currentState = initialState;
    const sound = createSoundSynth({ isEnabled: () => currentState?.settings?.soundEnabled !== false });
    let chatPopOpen = false;
    let chatSessionId = '';
    let chatReqId = '';
    let chatWaiting = false;
    let chatStreamBuf = '';
    let lastAmbient = { lastLine: '', lastPose: '' };
    let headpatUntil = 0;
    let headpatTimer = null;
    const bubbleCollapsed = false;
    let customRightPx = 54;
    let customLiftPx = 0;
    let manualPose = '';
    let tempMood = '';
    let tempLine = '';
    let tempFx = '';
    let tempUntil = 0;
    let tempTimer = null;
    let aiMood = '';
    let aiMoodText = '';
    let aiMoodUntil = 0;
    let aiMoodTimer = null;
    let walkingDir = 0;
    let landBounceUntil = 0;
    let landTimer = null;
    let flipLeft = false;
    let lastRenderSig = '';
    let currentAnchor = null;
    let boundInputBox = null;
    let keyBurstTimes = [];
    let lastActivityAt = Date.now();
    let animPhase = 0;
    const MIN_STATE_HOLD_MS = 600;
    let heldBaseStatus = '';
    let heldBaseSince = 0;
    let pendingHoldTimer = null;
    let walkFinishTimer = null;
    let walkStepTimer = null;

    let quotaInfo = null;
    let lastQuotaData = null;
    let wasLowQuota = false;
    let lastQuotaWarnAt = 0;

    function sendCmd(obj) {
      try {
        if (typeof window.__geminiPetCmd === 'function') {
          window.__geminiPetCmd(JSON.stringify(obj));
        }
      } catch {}
    }

    function sweepForeignDocks() {
      try {
        document.querySelectorAll('#ag-gemini-pet-dock').forEach((el) => {
          if (el !== dock) {
            el.removeAttribute('data-gp-live');
            el.remove();
          }
        });
      } catch {}
    }

    function isAiBusyNow(now = Date.now()) {
      return Boolean(chatWaiting || (aiMood && now < aiMoodUntil));
    }

    function setAiMoodState(mood, text, durationMs = 6500) {
      if (aiMoodTimer) { clearTimeout(aiMoodTimer); aiMoodTimer = null; }
      aiMood = mood || '';
      aiMoodText = text || '';
      aiMoodUntil = aiMood ? Date.now() + durationMs : 0;
      if (aiMood) {
        aiMoodTimer = setTimeout(() => {
          aiMoodTimer = null;
          if (!isAlive()) { destroySelf(); return; }
          if (Date.now() >= aiMoodUntil - 30) {
            aiMood = '';
            aiMoodText = '';
            aiMoodUntil = 0;
            render(true);
          }
        }, durationMs + 40);
      }
      render(true);
    }

    function clearTransientTimer() {
      if (tempTimer) { clearTimeout(tempTimer); tempTimer = null; }
      if (headpatTimer) { clearTimeout(headpatTimer); headpatTimer = null; }
    }

    function setTempReaction(mood, line, durationMs = 3600, fx = '') {
      if (!isAlive()) { destroySelf(); return; }
      clearTransientTimer();
      const safeDur = Math.max(600, Number(durationMs) || 3600);
      tempMood = mood;
      tempLine = line;
      tempFx = fx;
      tempUntil = Date.now() + safeDur;
      render(true);
      tempTimer = setTimeout(() => {
        tempTimer = null;
        if (!isAlive()) { destroySelf(); return; }
        if (Date.now() >= tempUntil - 30) {
          tempMood = '';
          tempLine = '';
          tempFx = '';
          tempUntil = 0;
          render(true);
        }
      }, safeDur + 40);
    }

    let rigPhysics = null;

    function triggerHeadpat() {
      const now = Date.now();
      lastActivityAt = now;
      sound.play('PURR');
      clearTransientTimer();
      if ((tempUntil > now && (tempMood === 'dizzy' || tempMood === 'redhot')) || (rigPhysics && rigPhysics.getShakeScore() >= 5)) {
        if (rigPhysics) rigPhysics.setShakeScore(0);
        tempUntil = 0;
        setTempReaction('coaxed', '哼…咕噜噜…才不是因为被顺毛才原谅你喵！', 3400, '♥');
        sendCmd({ type: 'headpat' });
        return;
      }
      if (currentState?.main?.status === 'error') {
        tempUntil = 0;
        setTempReaction('forgiven', '好嘛…看在主人摸头哄我的份上，就不跟报错计较啦喵~', 3200, '♥');
        sendCmd({ type: 'headpat' });
        return;
      }
      headpatUntil = now + 2600;
      render(true);
      headpatTimer = setTimeout(() => {
        headpatTimer = null;
        if (isAlive()) render(true);
      }, 2650);
      sendCmd({ type: 'headpat' });
      if (currentState?.chatOnline && currentState?.settings?.ambientAiEnabled !== false) {
        sendCmd({ type: 'ambientPoke', kind: 'pat' });
      }
    }

    function setChatPopOpen(nextOpen) {
      chatPopOpen = Boolean(nextOpen);
      chatPopEl.style.display = chatPopOpen ? '' : 'none';
      if (chatPopOpen) {
        sound.unlock();
        syncChatPopAccent();
        const aff = currentState?.affinity?.label || '';
        const preset = (currentState?.tonePresets || []).find((p) => p.id === (currentState?.settings?.tonePreset || 'catgirl'));
        if (chatPopNameEl) chatPopNameEl.textContent = preset?.label || 'Gemini 娘';
        if (chatPopAffEl) chatPopAffEl.textContent = aff;
        syncSendReady();
        setTimeout(() => { try { chatPopInputEl?.focus(); } catch {} }, 20);
      } else if (!chatWaiting) {
        setAiMoodState('', '', 0);
      }
      render(true);
    }

    let toastDownPt = null;
    toastEl.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      toastDownPt = { x: e.clientX, y: e.clientY };
    });
    toastEl.addEventListener('click', (e) => {
      e.stopPropagation();
      if (rigPhysics.isDragging() || currentState?.main?.status === 'waiting_approval') return;
      if (toastDownPt && Math.hypot(e.clientX - toastDownPt.x, e.clientY - toastDownPt.y) >= 5) {
        toastDownPt = null;
        return;
      }
      toastDownPt = null;
      setChatPopOpen(!chatPopOpen);
    });
    chatPopEl.addEventListener('mousedown', (e) => e.stopPropagation());
    chatPopEl.addEventListener('click', (e) => e.stopPropagation());
    chatPopEl.querySelector('.gp-chat-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setChatPopOpen(false);
    });
    chatPopFormEl?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const val = String(chatPopInputEl?.value || '').trim();
      if (!val || chatWaiting) return;
      sound.unlock();
      chatWaiting = true;
      chatStreamBuf = '';
      if (walkingDir !== 0) {
        if (walkStepTimer) { clearInterval(walkStepTimer); walkStepTimer = null; }
        if (walkFinishTimer) { clearTimeout(walkFinishTimer); walkFinishTimer = null; }
        walkingDir = 0;
        dock.style.transition = '';
        dock.style.transform = '';
      }
      if (aiMoodTimer) { clearTimeout(aiMoodTimer); aiMoodTimer = null; }
      aiMood = '';
      aiMoodText = '';
      aiMoodUntil = 0;
      if (chatPopSendEl) chatPopSendEl.disabled = true;
      if (chatPopBodyEl) {
        chatPopBodyEl.innerHTML =
          '<div class="gp-chat-q">我: ' + esc(val) + '</div>' +
          '<div class="gp-chat-a" data-gp-stream="1">…</div>';
        chatPopBodyEl.scrollTop = chatPopBodyEl.scrollHeight;
      }
      if (chatPopInputEl) chatPopInputEl.value = '';
      syncSendReady();
      render(true);
      sendCmd({ type: 'chatSend', sessionId: chatSessionId || undefined, message: val });
    });

    rigPhysics = createRigPhysics({
      dock,
      mainEl,
      mainImgEl,
      shadowEl,
      rigEl,
      rigTailEl,
      rigLegLEl,
      rigLegREl,
      rigBodyEl,
      toastEl,
      toastTxtEl,
      fxEl,
      sprites: SPRITES,
      getState: () => currentState,
      isAlive,
      getCustomRight: () => customRightPx,
      setCustomRight: (v) => { customRightPx = v; },
      getCustomLift: () => customLiftPx,
      setCustomLift: (v) => { customLiftPx = v; },
      getManualPose: () => manualPose,
      setManualPose: (v) => { manualPose = v; },
      getFlipLeft: () => flipLeft,
      setFlipLeft: (v) => { flipLeft = v; },
      setWalkingDir: (v) => { walkingDir = v; },
      getCurrentAnchor: () => currentAnchor,
      setLastActivityAt: (v) => { lastActivityAt = v; },
      getLastMainFile: () => lastMainFile,
      setLastMainFile: (v) => { lastMainFile = v; },
      getQuotaInfo: () => quotaInfo,
      render: (f) => render(f),
      setTempReaction,
      triggerHeadpat,
      onSound: (name) => sound.play(name),
      onInteraction: (kind, detail) => sendCmd({ type: 'interaction', kind, detail }),
      onAmbientPoke: (kind) => sendCmd({ type: 'ambientPoke', kind }),
      isAiActive: () => isAiBusyNow(),
      onLandBounce: (ms) => {
        sound.play('BOING');
        if (landTimer) { clearTimeout(landTimer); landTimer = null; }
        landBounceUntil = Date.now() + ms;
        render(true);
        landTimer = setTimeout(() => {
          landTimer = null;
          landBounceUntil = 0;
          if (isAlive()) render(true);
        }, ms + 20);
      },
    });

    function onComposerInput() {
      if (!isAlive()) { destroySelf(); return; }
      lastActivityAt = Date.now();
      if (currentState?.settings?.typingSync === false) return;
      const now = Date.now();
      keyBurstTimes = keyBurstTimes.filter((t) => now - t < 1500);
      keyBurstTimes.push(now);
      const st = currentState?.main?.status || 'idle';
      if (rigPhysics.isDragging() || headpatUntil > now || isAiBusyNow(now)) return;
      if (st !== 'idle' && st !== 'bored') return;
      if (keyBurstTimes.length >= 9) {
        if (tempMood !== 'happy' || now > tempUntil - 500) {
          setTempReaction('happy', '哇！主人打字手速好像闪电呀✦', 2400, '✦');
        }
      } else if (!manualPose && tempMood !== 'dizzy' && tempMood !== 'redhot') {
        if (tempMood !== 'listening' || now > tempUntil - 400) {
          setTempReaction('listening', '嗯嗯，认真听主人敲指令中喵～', 2000, '♪');
        }
      }
    }

    function ensureMounted() {
      if (!isAlive()) { destroySelf(); return false; }
      sweepForeignDocks();
      const anchor = findComposerAnchor();
      if (!anchor) return false;
      if (dock.parentElement !== anchor) {
        try {
          const cs = getComputedStyle(anchor);
          if (cs.position === 'static') anchor.style.position = 'relative';
        } catch {}
        anchor.appendChild(dock);
        currentAnchor = anchor;
      }
      const inputBox = getInputBoxForAnchor(anchor);
      if (boundInputBox !== inputBox) {
        if (boundInputBox) {
          try { boundInputBox.removeEventListener('input', onComposerInput, true); } catch {}
        }
        boundInputBox = inputBox;
        boundInputBox.addEventListener('input', onComposerInput, true);
      }
      return true;
    }

    function applyPositionStyles(poseKey) {
      const baseBottom = poseKey === 'loaf' ? -2 : -8;
      const totalBottom = baseBottom + customLiftPx;
      dock.style.right = Math.round(customRightPx) + 'px';
      dock.style.bottom = 'calc(100% + ' + Math.round(totalBottom) + 'px)';
    }

    function getQuotaThreshold() {
      const n = Number(currentState?.settings?.quotaThreshold ?? 5);
      return Number.isFinite(n) ? Math.max(1, Math.min(50, Math.round(n))) : 5;
    }

    let settingsPanel = null;

    function evaluateQuotaMetrics(data) {
      if (!data || !Array.isArray(data.groups) || !data.groups.length) return quotaInfo;
      lastQuotaData = data;
      const model = String(data?.speed?.model || currentState?.main?.modelName || '');
      const want3p = /claude|anthropic|sonnet|opus|haiku|gpt/i.test(model);
      const picked =
        data.groups.find((g) => {
          const id = String((g.id || '') + ' ' + (g.name || '')).toLowerCase();
          return want3p ? /3p|claude|anthropic|gpt/.test(id) : /gemini/.test(id);
        }) || data.groups[0];
      if (!picked) return quotaInfo;

      const validFrac = (w) => {
        if (!w || w.available === false || w.disabled) return null;
        if (w.expired) return 1;
        const v = typeof w.remaining === 'number' ? w.remaining : w.remainingFraction;
        return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1 ? v : null;
      };

      const w5 = picked.windows?.['5h'] || picked.fiveHour;
      const ww = picked.windows?.weekly || picked.weekly;
      const f5 = validFrac(w5);
      const fw = validFrac(ww);

      const parts = [];
      if (f5 !== null) parts.push('5h ' + Math.round(f5 * 100) + '%');
      if (fw !== null) parts.push('周 ' + Math.round(fw * 100) + '%');
      const gName = picked.name || picked.id || '当前模型';
      const summaryText = parts.length ? (gName + ' · ' + parts.join(' · ')) : gName;

      let lowWin = null;
      let lowFrac = null;
      let lowObj = null;
      if (f5 !== null && (fw === null || f5 <= fw)) {
        lowWin = '5h额度';
        lowFrac = f5;
        lowObj = w5;
      } else if (fw !== null) {
        lowWin = '周额度';
        lowFrac = fw;
        lowObj = ww;
      }

      const th = getQuotaThreshold();
      const isLow = lowFrac !== null && lowFrac < (th / 100);
      const minPctNum = lowFrac !== null ? lowFrac * 100 : 100;
      const minPctText = minPctNum < 1 && minPctNum > 0 ? minPctNum.toFixed(1) : String(Math.round(minPctNum));
      const resetInMs = lowObj?.resetAt ? Math.max(0, Date.parse(lowObj.resetAt) - Date.now()) : 0;
      const resetText = fmtResetMs(resetInMs);

      quotaInfo = {
        groupName: gName,
        fivePct: f5 !== null ? Math.round(f5 * 100) : null,
        weekPct: fw !== null ? Math.round(fw * 100) : null,
        minFrac: lowFrac,
        isLow,
        summaryText,
        alertText: isLow
          ? ('⚠ ' + gName + ' ' + lowWin + '仅剩 ' + minPctText + '%（' + resetText + '后刷新），快没电啦喵🔋')
          : '',
      };

      const alertEnabled = currentState?.settings?.quotaAlert !== false;
      const now = Date.now();
      if (isLow && alertEnabled && (!wasLowQuota || now - lastQuotaWarnAt > 300000)) {
        lastQuotaWarnAt = now;
        setTempReaction('tired', quotaInfo.alertText, 7000, '🔋');
        sendCmd({ type: 'quotaAlert', message: quotaInfo.alertText });
      }
      wasLowQuota = isLow;
      if (isSettingsDialogOpen() && settingsPanel) settingsPanel.ensureSettingsMounted();
      return quotaInfo;
    }

    settingsPanel = createSettingsPanel({
      getState: () => currentState,
      sendCmd,
      getQuotaThreshold,
      getQuotaInfo: () => quotaInfo,
      reEvaluateQuota: () => {
        wasLowQuota = false;
        if (lastQuotaData) evaluateQuotaMetrics(lastQuotaData);
      },
      getManualPose: () => manualPose,
      setManualPose: (v) => { manualPose = v; customLiftPx = 0; },
      resetPetPosition: () => {
        customRightPx = 54;
        customLiftPx = 0;
        manualPose = '';
        tempMood = '';
        tempUntil = 0;
      },
      render: (f) => render(f),
    });

    function render(force) {
      if (!ensureMounted() || !currentState) return;
      const cfg = currentState.settings || {};
      const shouldShow = cfg.displayMode !== 'desktop';
      dock.setAttribute('data-hidden', shouldShow ? '0' : '1');
      if (!shouldShow) return;

      const now = Date.now();
      const main = currentState.main || {};
      const subs = currentState.subagents || [];
      const pendingConfs = Array.isArray(currentState.pendingConfirmations) ? currentState.pendingConfirmations : [];
      const topApprovalConf = pendingConfs.find((x) => x.kind === 'approval');
      const ambRaw = currentState.ambientBubble && (!currentState.ambientBubble.expiresAt || now < currentState.ambientBubble.expiresAt)
        ? currentState.ambientBubble
        : null;
      const headpat = now < headpatUntil;
      const hasTemp = now < tempUntil && tempMood;
      const isAiActive = isAiBusyNow(now);
      const isLanding = now < landBounceUntil;
      const isBusyWorking = isAiActive || (main.active && main.status !== 'idle' && main.status !== 'bored' && main.status !== 'sleeping');
      if (currentState.compactEvent && currentState.compactEvent.id && currentState.compactEvent.id !== lastCompactId) {
        lastCompactId = currentState.compactEvent.id;
        if (cfg.compactNotify !== false && !rigPhysics.isDragging() && !isBusyWorking) {
          setTempReaction('compact', currentState.compactEvent.summary || '上下文已自动压缩瘦身', 3000, '');
        }
      }
      const activeAmbient = ambRaw && !topApprovalConf && !chatPopOpen && !isAiActive && !isBusyWorking ? ambRaw : null;
      if (activeAmbient && activeAmbient.id !== lastAmbientBubbleId) {
        lastAmbientBubbleId = activeAmbient.id;
        clearTransientTimer();
        tempUntil = 0;
        headpatUntil = 0;
        if (cfg.soundEnabled !== false) {
          const m = activeAmbient.mood;
          sound.play(m === 'redhot' || m === 'puffed' ? 'ANGRY' : (m === 'pat' || m === 'coaxed' ? 'PURR' : (m === 'celebrating' ? 'SPARKLE' : 'CHIME')));
        }
        const remMs = Math.max(1200, (activeAmbient.expiresAt || (now + 8500)) - now);
        if (ambExpireTimer) clearTimeout(ambExpireTimer);
        ambExpireTimer = setTimeout(() => {
          if (!ambHover && isAlive()) render(true);
        }, remMs + 120);
      }
      const dragging = rigPhysics.isDragging();
      const dragMoved = rigPhysics.isDragMoved();
      const shakeScore = rigPhysics.getShakeScore();

      const rawStatus = main.status || 'idle';
      const bypassHold = !heldBaseStatus || rawStatus === 'error' || rawStatus === 'waiting_approval' || rawStatus === 'celebrating' || rawStatus === 'praising';
      if (rawStatus !== heldBaseStatus) {
        if (bypassHold || now - heldBaseSince >= MIN_STATE_HOLD_MS) {
          heldBaseStatus = rawStatus;
          heldBaseSince = now;
          if (pendingHoldTimer) { clearTimeout(pendingHoldTimer); pendingHoldTimer = null; }
        } else if (!pendingHoldTimer) {
          const waitMs = Math.max(40, MIN_STATE_HOLD_MS - (now - heldBaseSince) + 10);
          pendingHoldTimer = setTimeout(() => {
            pendingHoldTimer = null;
            if (isAlive()) render(true);
          }, waitMs);
        }
      }

      let poseKey = heldBaseStatus || rawStatus;
      let displayLine = main.actionText || '待机中';
      let fxChar = '';

      // Priority: 拖拽 > 审批 > AI 活跃对话 > 手动互动 > 随机闲置动作 > baseState
      if (dragging && dragMoved) {
        if (shakeScore >= 9) {
          poseKey = 'redhot';
          displayLine = '哈——！（炸毛）别再甩我啦要挠你喵！！';
          fxChar = '💢';
        } else if (shakeScore >= 5) {
          poseKey = 'dizzy';
          displayLine = '喵呜呜…天旋地转成螺旋星云了 >_<';
          fxChar = '💫';
        } else {
          poseKey = 'surprised';
          displayLine = '喵！？突然被主人拎起来了！';
          fxChar = '❗';
        }
      } else if (topApprovalConf) {
        poseKey = 'waiting_approval';
        displayLine = topApprovalConf.summary || main.actionText || '有后台对话正在等 Allow/Reject 确认喵！';
        fxChar = '⏳';
      } else if (isAiActive) {
        if (chatWaiting) {
          poseKey = 'thinking';
          displayLine = '认真思考回复中…';
          fxChar = '💭';
        } else {
          poseKey = aiMood;
          displayLine = aiMoodText || '…';
          fxChar = '✦';
        }
      } else if (headpat) {
        poseKey = 'pat';
        displayLine = manualPose === 'loaf' ? '趴着被主人呼噜呼噜…暖呼呼的喵～' : '呼噜噜…再多摸两下喵～';
        fxChar = '♥';
      } else if (main.status === 'praising' && (!hasTemp || tempMood === 'loaf')) {
        poseKey = 'praising';
        displayLine = main.praiseLine || main.actionText || '辛苦啦~ 这块交接得很漂亮！';
        fxChar = '♥';
      } else if (hasTemp) {
        poseKey = tempMood;
        displayLine = tempLine || STATUS_LABELS[tempMood] || displayLine;
        fxChar = tempFx || '';
      } else if (customLiftPx > 28) {
        poseKey = 'floating';
        displayLine = '悬停在半空偷看主人写字~（拖下去或点归位落下）';
      } else if (manualPose === 'float') {
        poseKey = 'floating';
        displayLine = isBusyWorking
          ? '反重力悬浮盯着干活中：' + (main.actionText || '工作')
          : '反——重——力——喵～（正在空中翻身）';
      } else if (manualPose === 'loaf') {
        poseKey = 'loaf';
        displayLine = isBusyWorking
          ? '趴在输入框上监工中：' + (main.actionText || '工作')
          : '舒舒服服趴在输入框篮子上晒太阳喵～';
      } else if (activeAmbient) {
        poseKey = activeAmbient.mood || 'happy';
        displayLine = activeAmbient.text || displayLine;
        fxChar = activeAmbient.mood === 'celebrating' ? '✦' : (activeAmbient.mood === 'oops' ? '💦' : '');
      } else if (walkingDir !== 0 && !isBusyWorking) {
        poseKey = 'terminal';
        displayLine = walkingDir > 0 ? '溜达溜达…向右巡逻边框喵～' : '哒哒哒…在输入框上散步巡逻中～';
      }

      applyPositionStyles(poseKey);

      const confKeyList = pendingConfs.map((c) => `${c.id}:${c.remindCount || 0}:${c.canQuickAction}:${c.elapsedSec || 0}`);
      const sig = JSON.stringify({
        h: headpat, pk: poseKey, dl: displayLine, fx: fxChar, b: bubbleCollapsed,
        m: main, s: subs, d: cfg.displayMode, p: cfg.praiseMode, sk: cfg.skin || 'default',
        pp: cfg.pixelProps === true,
        mp: manualPose, dr: dragging && dragMoved, lf: customLiftPx > 28,
        wl: walkingDir, lb: isLanding, fl: flipLeft, ap: animPhase,
        pc: confKeyList, cpo: chatPopOpen, ab: activeAmbient ? activeAmbient.id : '',
        cw: chatWaiting, am: aiMood, au: aiMoodUntil > now,
      });
      if (!force && sig === lastRenderSig) return;
      lastRenderSig = sig;

      let shouldPlayConfSound = false;
      for (const c of pendingConfs) {
        const prevR = seenConfs.get(c.id);
        if (prevR === undefined || (c.remindCount || 0) > prevR) {
          shouldPlayConfSound = true;
        }
        seenConfs.set(c.id, c.remindCount || 0);
      }
      if (shouldPlayConfSound && cfg.alertSound !== false) {
        sound.play('CHIME');
      }

      const stackSig = JSON.stringify(pendingConfs);
      if (stackSig !== lastStackSig) {
        lastStackSig = stackSig;
        if (!pendingConfs.length) {
          stackEl.style.display = 'none';
          stackEl.innerHTML = '';
        } else {
          const visCards = pendingConfs.slice(0, 4);
          const extraCnt = Math.max(0, pendingConfs.length - visCards.length);
          stackEl.style.display = '';
          stackEl.innerHTML =
            visCards.map((c) => {
              const kindCls = c.kind === 'plan_review' ? 'plan' : c.kind === 'turn_done' ? 'done' : '';
              const kindIcon = c.kind === 'plan_review'
                ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>'
                : c.kind === 'turn_done'
                  ? '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>'
                  : '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>';
              const kindTxt = c.kind === 'plan_review' ? kindIcon + '等拍板' : c.kind === 'turn_done' ? kindIcon + '已完成' : kindIcon + '待审批';
              let actsHtml = '';
              if (c.kind === 'approval' && c.canQuickAction) {
                actsHtml = '<div class="gp-card-acts">' +
                  '<button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="' + esc(c.id) + '">允许</button>' +
                  '<button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="' + esc(c.id) + '">拒绝</button>' +
                '</div>';
              } else if (c.kind === 'plan_review') {
                actsHtml = c.canQuickAction
                  ? '<div class="gp-card-acts">' +
                      '<button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="' + esc(c.id) + '">同意继续</button>' +
                      '<button type="button" class="gp-card-act" data-gpc-focus="' + esc(c.id) + '">去查看</button>' +
                      '<button type="button" class="gp-card-act" data-gpc-del="' + esc(c.id) + '">已处理</button>' +
                    '</div>'
                  : '<div class="gp-card-acts">' +
                      '<button type="button" class="gp-card-act" data-gpc-focus="' + esc(c.id) + '">去拍板</button>' +
                      '<button type="button" class="gp-card-act" data-gpc-del="' + esc(c.id) + '">已处理</button>' +
                    '</div>';
              }
              return '<div class="gp-card" data-gpc-card="' + esc(c.id) + '">' +
                '<div class="gp-card-head">' +
                  '<span class="gp-card-proj"><span class="gp-card-dot" style="background:' + esc(c.projectColor || '#a1a1aa') + '"></span>' + esc((c.projectName || 'Antigravity') + ' · ' + (c.sessionTitle || '')) + '</span>' +
                  '<span class="gp-card-meta">' +
                    '<span class="gp-card-kind ' + kindCls + '">' + kindTxt + '</span>' +
                    '<span>' + (c.elapsedSec || 0) + 's</span>' +
                    '<button type="button" class="gp-card-del" data-gpc-del="' + esc(c.id) + '" title="忽略">×</button>' +
                  '</span>' +
                '</div>' +
                '<div class="gp-card-sum">' + esc(c.summary || '') + '</div>' +
                actsHtml +
              '</div>';
            }).join('') +
            (extraCnt > 0
              ? '<div class="gp-stack-more"><span>+' + extraCnt + ' 条待确认</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="忽略全部">忽略全部</button></div>'
              : '');

          stackEl.querySelectorAll('[data-gpc-del]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const id = btn.getAttribute('data-gpc-del');
              if (id) sendCmd({ type: 'confirmationDismiss', id });
            });
          });
          stackEl.querySelectorAll('[data-gpc-focus]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const id = btn.getAttribute('data-gpc-focus');
              if (id) sendCmd({ type: 'confirmationFocus', id });
            });
          });
          stackEl.querySelectorAll('[data-gpc-act]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const id = btn.getAttribute('data-gpc-id');
              const decision = btn.getAttribute('data-gpc-act');
              if (id && decision) {
                btn.disabled = true;
                sendCmd({ type: 'confirmationAction', id, decision });
              }
            });
          });
          stackEl.querySelectorAll('[data-gpc-card]').forEach((card) => {
            card.addEventListener('click', (e) => {
              e.stopPropagation();
              const id = card.getAttribute('data-gpc-card');
              if (id) sendCmd({ type: 'confirmationFocus', id });
            });
          });
          stackEl.querySelector('[data-gpc-clear]')?.addEventListener('click', (e) => {
            e.stopPropagation();
            sendCmd({ type: 'confirmationDismissAll' });
          });
        }
      }

      const activeSkin = rigPhysics.getActiveSkin();
      rigPhysics.syncRigSkin(false);
      propsEl.style.display = (cfg.pixelProps === true) ? '' : 'none';

      let mainFile = poseKey === 'pat' ? 'pat.webp' : (MAIN_MAP[poseKey] || 'idle.webp');
      if (!headpat && !dragging && !hasTemp && !isAiActive && main.status === 'celebrating' && subs.length > 0 && poseKey === 'celebrating') {
        mainFile = 'proud.webp';
      } else if (!headpat && !dragging && !hasTemp && !isAiActive && walkingDir !== 0) {
        mainFile = (animPhase % 2 === 0) ? 'running.webp' : 'happy.webp';
      } else if (!headpat && !dragging && !hasTemp && !isAiActive && !manualPose && (poseKey === 'idle' || poseKey === 'bored')) {
        const slot = animPhase % 16;
        if (poseKey === 'bored') {
          mainFile = (slot === 6 || slot === 7 || slot === 14 || slot === 15) ? 'yawn.webp' : 'hum.webp';
        } else {
          mainFile = (slot === 5 || slot === 6) ? 'idle-2.webp'
            : (slot === 11 || slot === 12) ? 'idle-3.webp'
            : (slot === 15) ? 'yawn.webp'
            : 'idle.webp';
        }
      }

      let mirrorSprite = false;
      const resolveMainSpriteSafe = (file) => {
        if (activeSkin !== 'default') {
          const prefix = 'skins/' + activeSkin + '/';
          if (SPRITES[prefix + file]) return SPRITES[prefix + file];
          if (file === 'edge_left_peek.webp' && SPRITES[prefix + 'edge_right_peek.webp']) {
            mirrorSprite = true;
            return SPRITES[prefix + 'edge_right_peek.webp'];
          }
          if (file === 'mini.webp') {
            if (SPRITES[prefix + 'compact.webp']) return SPRITES[prefix + 'compact.webp'];
            if (SPRITES[prefix + 'idle.webp']) return SPRITES[prefix + 'idle.webp'];
          }
          if (SPRITES[prefix + 'idle.webp']) return SPRITES[prefix + 'idle.webp'];
        }
        if (SPRITES[file]) return SPRITES[file];
        if (file === 'edge_left_peek.webp' && SPRITES['edge_right_peek.webp']) {
          mirrorSprite = true;
          return SPRITES['edge_right_peek.webp'];
        }
        if (file === 'mini.webp') {
          return SPRITES['compact.webp'] || SPRITES['idle.webp'] || '';
        }
        return SPRITES['idle.webp'] || rigPhysics.resolveSprite(file);
      };

      const mainSrc = resolveMainSpriteSafe(mainFile);
      const isPraising = main.status === 'praising' && !dragging && !headpat;

      const mainClasses = ['gp-main'];
      if (dragging && dragMoved) mainClasses.push('gp-dragged');
      else if (poseKey === 'dizzy' || poseKey === 'redhot') mainClasses.push('gp-dizzy');
      else if (poseKey === 'loaf') mainClasses.push('gp-loaf');
      else if (poseKey === 'floating') mainClasses.push('gp-floating');
      else if (walkingDir !== 0) mainClasses.push('gp-walking');
      else if (isPraising) mainClasses.push('gp-praising');
      else if (headpat || poseKey === 'celebrating' || poseKey === 'happy' || poseKey === 'coaxed') mainClasses.push('gp-happy');
      if (isLanding) mainClasses.push('gp-land');
      if (flipLeft !== mirrorSprite) mainClasses.push('gp-flip-left');

      const patHandSvg = '<svg class="gp-pat-hand" viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><path d="M8 16 C8 10 13 6 19 6 C25 6 29 10 29 15 C29 20 25 23 18 23 C12 23 8 20 8 16 Z" fill="#ffe8dc" stroke="#7c3aed" stroke-width="2"/><path d="M13 13 L13 18 M18 12 L18 18 M23 13 L23 18" stroke="#f472b6" stroke-width="1.8" stroke-linecap="round"/></svg>';

      const chibisHtmlInner = subs.length
        ? subs.slice(0, 4).map((s, i) => {
            const isPraised = s.status === 'praised' || (isPraising && !s.active);
            const cf = isPraised ? 'chibi/f16.webp' : (CHIBI_MAP[s.status] || 'chibi/f8.webp');
            const skinPose = isPraised ? 'happy.webp' : (MAIN_MAP[s.status] || 'thinking.webp');
            const csrc = activeSkin !== 'default'
              ? (SPRITES['skins/' + activeSkin + '/' + cf] || rigPhysics.resolveSprite(skinPose) || SPRITES[cf] || '')
              : (SPRITES[cf] || '');
            const tip = (s.role ? s.role + ': ' : '') + (s.actionText || '');
            const subSay = i === 0 && activeAmbient?.subagentLine ? activeAmbient.subagentLine : '';
            return '<div class="gp-chibi-wrap" title="' + esc(tip) + '">' +
              (subSay ? '<div class="gp-chibi-say">' + esc(subSay) + '</div>' : '') +
              '<div class="gp-chibi-tip">' + esc(s.actionText || s.role) + '</div>' +
              '<div class="gp-chibi ' + (isPraised ? 'gp-praised' : '') + '" style="animation-delay:' + (i * 0.2).toFixed(2) + 's">' +
                (isPraised ? patHandSvg + '<span class="gp-sub-heart">♥</span>' : '') +
                '<img src="' + csrc + '" alt="sub" />' +
              '</div></div>';
          }).join('')
        : '';

      const isCelebratingToken = !dragging && !headpat && !hasTemp && main.status === 'celebrating' && cfg.tokenReport !== false && Boolean(main.turnTokenReport);
      const isApprovalWait = !dragging && !headpat && !hasTemp && main.status === 'waiting_approval';
      const showAmbient = Boolean(activeAmbient && !dragging && !headpat && !hasTemp && !isApprovalWait);
      const showToast = !chatPopOpen && ((dragging && dragMoved) || headpat || hasTemp || isPraising || isCelebratingToken || isApprovalWait || showAmbient);
      const toastLine = isPraising && !dragging && !headpat && !hasTemp
        ? (main.praiseLine || '辛苦啦～摸摸头夸奖喵✦')
        : isApprovalWait
        ? (main.actionText || '⏳ 有操作正在等待 Allow/Reject 审批确认喵！')
        : showAmbient
        ? activeAmbient.text
        : isCelebratingToken
        ? main.turnTokenReport
        : (headpat && currentState?.memory?.quip && Math.random() < 0.35)
        ? currentState.memory.quip
        : displayLine;
      const toastMood =
        (isCelebratingToken || (typeof toastLine === 'string' && toastLine.indexOf('📊') >= 0))
          ? 'token'
          : (isApprovalWait || poseKey === 'tired' || poseKey === 'redhot' || poseKey === 'dizzy' || main.status === 'error')
          ? 'warn'
          : (headpat || isPraising || poseKey === 'pat' || poseKey === 'coaxed' || poseKey === 'praising' || poseKey === 'happy')
          ? 'praise'
          : 'soft';

      if (showToast) {
        syncChatPopAccent();
        const wasHidden = toastEl.style.display === 'none';
        const cleanToastLine = String(toastLine || '').replace(/\s*✦+/g, '').trim();
        toastEl.style.display = '';
        toastEl.setAttribute('data-mood', toastMood);
        if (toastTxtEl.textContent !== cleanToastLine) {
          toastTxtEl.textContent = cleanToastLine;
          toastTxtEl.title = cleanToastLine;
        }
        const chips = showAmbient && Array.isArray(activeAmbient?.chips) ? activeAmbient.chips : [];
        if (chips.length) {
          toastChipsEl.style.display = '';
          toastChipsEl.innerHTML = chips.map((ch) => (
            '<button type="button" class="gp-chip" data-amb-id="' + esc(activeAmbient.id) + '" data-amb-label="' + esc(ch.label) + '" data-amb-intent="' + esc(ch.intent || ch.label) + '">' + esc(ch.label) + '</button>'
          )).join('');
          toastChipsEl.querySelectorAll('.gp-chip').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => { e.stopPropagation(); });
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              sound.unlock();
              sound.play('CHIME');
              btn.disabled = true;
              sendCmd({
                type: 'ambientChip',
                utteranceId: btn.getAttribute('data-amb-id') || '',
                chipLabel: btn.getAttribute('data-amb-label') || '',
                chipIntent: btn.getAttribute('data-amb-intent') || '',
              });
            });
          });
        } else {
          toastChipsEl.style.display = 'none';
          toastChipsEl.innerHTML = '';
        }
        if (wasHidden) {
          toastEl.style.animation = 'none';
          void toastEl.offsetWidth;
          toastEl.style.animation = '';
        }
      } else {
        toastEl.style.display = 'none';
        toastChipsEl.style.display = 'none';
        toastChipsEl.innerHTML = '';
      }

      const chibisSig = JSON.stringify({ subs, isPraising, subSay: activeAmbient?.subagentLine || '', skin: activeSkin });
      if (chibisSig !== lastChibisSig) {
        lastChibisSig = chibisSig;
        if (subs.length) {
          chibisWrapEl.style.display = '';
          chibisWrapEl.innerHTML = chibisHtmlInner;
        } else {
          chibisWrapEl.style.display = 'none';
          chibisWrapEl.innerHTML = '';
        }
      }

      mainEl.className = mainClasses.join(' ');
      shadowEl.style.display = (customLiftPx > 12 || (dragging && dragMoved)) ? 'none' : '';
      if (!(dragging && dragMoved)) {
        if (rigEl.style.display !== 'none') rigEl.style.display = 'none';
        if (mainImgEl.style.display !== '') mainImgEl.style.display = '';
      }
      const spriteKey = activeSkin + ':' + mainFile;
      if (spriteKey !== lastMainFile) {
        lastMainFile = spriteKey;
        mainImgEl.src = mainSrc;
      }
      if (fxChar) {
        fxEl.style.display = '';
        fxEl.textContent = fxChar;
      } else {
        fxEl.style.display = 'none';
      }

      if (dragging && dragMoved) {
        mainEl.style.transform = 'rotate(' + rigPhysics.getDragTiltDeg().toFixed(1) + 'deg) scale(1.04)';
      } else {
        mainEl.style.transform = '';
      }
    }

    const exprTicker = setInterval(() => {
      if (!isAlive()) { destroySelf(); return; }
      const cfg = currentState?.settings || {};
      if (cfg.displayMode === 'desktop' || rigPhysics.isDragging() || isAiBusyNow() || chatPopOpen || headpatUntil > Date.now() || Date.now() < tempUntil || manualPose) return;
      const st = currentState?.main?.status || 'idle';
      if (st === 'idle' || walkingDir !== 0) {
        animPhase++;
        render(false);
      }
    }, 850);

    let ambientTimer = null;
    function scheduleAmbient() {
      if (ambientTimer) clearTimeout(ambientTimer);
      if (!isAlive()) return;
      const delay = getNextAmbientDelayMs(currentState?.settings?.bubbleActivity || 'normal');
      ambientTimer = setTimeout(() => {
        if (!isAlive()) { destroySelf(); return; }
        try {
          const now = Date.now();
          const main = currentState?.main || {};
          const cfg = currentState?.settings || {};
          if (cfg.displayMode === 'desktop') return;
          if (cfg.staticFocusMode) {
            if (walkingDir !== 0) { walkingDir = 0; render(true); }
            return;
          }
          const gateOk = !isAiBusyNow(now) && canTriggerAmbient({
            isDragging: rigPhysics.isDragging(),
            isDropping: landBounceUntil > now,
            isSleeping: main.status === 'sleeping',
            isChatOpen: chatPopOpen,
            isWaitingReply: chatWaiting,
            isApprovalActive: main.status === 'waiting_approval',
            isAgentBusy: Boolean(main.active && main.status !== 'idle' && main.status !== 'bored'),
            isContextMenuOpen: false,
            isHiddenByBlacklist: false,
            isSettingsOpen: isSettingsDialogOpen(),
          });
          if (!gateOk) {
            if (main.active && walkingDir !== 0) { walkingDir = 0; render(true); }
            return;
          }
          if (headpatUntil > now || now < tempUntil || customLiftPx > 28 || manualPose || now - lastActivityAt < 10000) return;

          if (Math.random() < 0.25) {
            lastActivityAt = now;
            const maxR = Math.max(40, (currentAnchor?.clientWidth || 500) - 96);
            const dir = customRightPx > maxR * 0.65 ? -1 : customRightPx < 36 ? 1 : (Math.random() < 0.5 ? -1 : 1);
            walkingDir = dir;
            flipLeft = dir > 0;
            const delta = Math.round(32 + Math.random() * 68);
            const nextRight = Math.max(18, Math.min(maxR, customRightPx + dir * delta));
            const moveDx = customRightPx - nextRight;
            if (walkStepTimer) { clearInterval(walkStepTimer); walkStepTimer = null; }
            if (walkFinishTimer) { clearTimeout(walkFinishTimer); walkFinishTimer = null; }
            render(true);
            dock.style.transition = 'transform 1.85s cubic-bezier(0.22, 1, 0.36, 1)';
            dock.style.transform = 'translate3d(' + moveDx.toFixed(1) + 'px,0,0)';
            walkStepTimer = setInterval(() => {
              if (!isAlive() || walkingDir === 0 || rigPhysics.isDragging()) {
                clearInterval(walkStepTimer);
                walkStepTimer = null;
                return;
              }
              animPhase++;
              render(false);
            }, 240);
            walkFinishTimer = setTimeout(() => {
              walkFinishTimer = null;
              if (walkStepTimer) { clearInterval(walkStepTimer); walkStepTimer = null; }
              if (!isAlive()) { destroySelf(); return; }
              if (!rigPhysics.isDragging() && walkingDir !== 0) {
                customRightPx = nextRight;
                dock.classList.add('gp-no-trans');
                dock.style.transition = '';
                dock.style.transform = '';
                void dock.offsetHeight;
                dock.classList.remove('gp-no-trans');
              }
              walkingDir = 0;
              render(true);
            }, 1900);
          } else {
            lastActivityAt = now;
            const preset = cfg.tonePreset || 'catgirl';
            const pool = AMBIENT_POOLS[preset] || AMBIENT_POOLS.catgirl;
            const picked = pickAmbientLineAndPose(pool, lastAmbient);
            lastAmbient = { lastLine: picked.text, lastPose: picked.pose };
            setTempReaction(picked.pose || 'happy', picked.text, 5600, '♪');
          }
        } finally {
          scheduleAmbient();
        }
      }, delay);
    }
    scheduleAmbient();

    let moTimer = null;
    const mo = new MutationObserver(() => {
      if (!isAlive()) { destroySelf(); return; }
      if (moTimer) return;
      moTimer = setTimeout(() => {
        moTimer = null;
        if (!isAlive()) { destroySelf(); return; }
        sweepForeignDocks();
        if (!dock.isConnected) render(true);
        if (!rigPhysics.isDragging() && isSettingsDialogOpen()) settingsPanel.ensureSettingsMounted();
      }, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    async function pollQuota() {
      const data = await fetchIdeQuotaMetrics();
      if (data) evaluateQuotaMetrics(data);
    }

    const quotaTicker = setInterval(() => {
      if (!isAlive()) { destroySelf(); return; }
      pollQuota();
    }, 15000);
    setTimeout(() => {
      if (!isAlive()) { destroySelf(); return; }
      pollQuota();
    }, 1500);

    function reportTelemetry() {
      if (!isAlive()) return;
      try {
        sendCmd({ type: 'pageTelemetry', ...probePageConfirmationTelemetry() });
      } catch {}
    }
    const telTicker = setInterval(reportTelemetry, 2500);
    window.addEventListener('focus', reportTelemetry);
    window.addEventListener('blur', reportTelemetry);
    setTimeout(reportTelemetry, 600);

    let destroyedSelf = false;
    function destroySelf() {
      if (destroyedSelf) return;
      destroyedSelf = true;
      try { if (ambientTimer) clearTimeout(ambientTimer); } catch {}
      try { if (ambExpireTimer) clearTimeout(ambExpireTimer); } catch {}
      try { if (pendingHoldTimer) clearTimeout(pendingHoldTimer); } catch {}
      try { if (tempTimer) clearTimeout(tempTimer); } catch {}
      try { if (headpatTimer) clearTimeout(headpatTimer); } catch {}
      try { if (landTimer) clearTimeout(landTimer); } catch {}
      try { if (aiMoodTimer) clearTimeout(aiMoodTimer); } catch {}
      try { if (walkFinishTimer) clearTimeout(walkFinishTimer); } catch {}
      try { if (walkStepTimer) clearInterval(walkStepTimer); } catch {}
      try { clearInterval(exprTicker); } catch {}
      try { clearInterval(quotaTicker); } catch {}
      try { clearInterval(telTicker); } catch {}
      try { window.removeEventListener('focus', reportTelemetry); } catch {}
      try { window.removeEventListener('blur', reportTelemetry); } catch {}
      try { rigPhysics.cleanup(); } catch {}
      try { if (moTimer) clearTimeout(moTimer); } catch {}
      try { mo.disconnect(); } catch {}
      try { if (boundInputBox) boundInputBox.removeEventListener('input', onComposerInput, true); } catch {}
      try { dock.removeAttribute('data-gp-live'); dock.remove(); } catch {}
      if (isAlive()) {
        try { document.getElementById(SETTINGS_SEC_ID)?.remove(); } catch {}
        try { document.getElementById(STYLE_ID)?.remove(); } catch {}
      }
    }

    let lastVisionHandledTs = 0;
    let lastBreakHandledAt = 0;

    window.__geminiComposerPet = {
      version: COMPOSER_VERSION,
      setState(next) {
        if (!isAlive()) { destroySelf(); return; }
        if (rigPhysics.isDragging()) { currentState = next; return; }
        currentState = next;
        const now = Date.now();
        if (next?.visionResult?.ts && next.visionResult.ts !== lastVisionHandledTs) {
          lastVisionHandledTs = next.visionResult.ts;
          setTempReaction('vision', next.visionResult.text, 8000, '👀');
        } else if (next?.energy?.breakDue && now - lastBreakHandledAt > 600000) {
          lastBreakHandledAt = now;
          setTempReaction('pomodoro', '主人已经连续专注 ' + next.energy.workMinutes + ' 分钟啦，起身喝口水伸个懒腰喵💧', 7500, '💧');
        } else {
          render(false);
        }
        if (isSettingsDialogOpen()) settingsPanel.ensureSettingsMounted();
      },
      setPose(pose) {
        manualPose = pose || '';
        customLiftPx = 0;
        render(true);
        return manualPose;
      },
      playAction(act) {
        if (act === 'drink') setTempReaction('drink', '吨吨吨～补满能量继续干活！', 3200, '💧');
        else if (act === 'stretch') setTempReaction('stretch', '伸——懒——腰——✦', 3000, '✦');
        else if (act === 'dizzy') setTempReaction('dizzy', '喵呜呜…晕头转向了 >_<', 3600, '💫');
        else if (act === 'loaf') { manualPose = 'loaf'; customLiftPx = 0; tempMood = ''; tempUntil = 0; render(true); }
        else if (act === 'stand') { customRightPx = 54; manualPose = ''; customLiftPx = 0; tempMood = ''; tempUntil = 0; rigPhysics.setShakeScore(0); dock.style.transform = ''; dock.style.transition = ''; render(true); }
        return true;
      },
      mountSettings() {
        return settingsPanel.ensureSettingsMounted();
      },
      checkQuota(mockData) {
        if (mockData) return evaluateQuotaMetrics(mockData);
        return pollQuota().then(() => quotaInfo);
      },
      onChatEvent(ev) {
        if (!isAlive() || !ev || typeof ev !== 'object') return;
        if (ev.type === 'start') {
          if (!chatSessionId && ev.sessionId) chatSessionId = ev.sessionId;
          if (ev.requestId) chatReqId = ev.requestId;
          return;
        }
        if (ev.sessionId && chatSessionId && ev.sessionId !== chatSessionId) return;
        if (ev.requestId && chatReqId && ev.requestId !== chatReqId) return;
        if (ev.type === 'mood' && ev.mood) {
          setAiMoodState(ev.mood, chatStreamBuf || '…', 6500);
          sound.play(ev.mood === 'redhot' || ev.mood === 'puffed' ? 'ANGRY' : 'CHIME');
        } else if (ev.type === 'delta' && ev.text) {
          chatStreamBuf += ev.text;
          if (chatPopBodyEl) {
            const streamEl = chatPopBodyEl.querySelector('[data-gp-stream="1"]');
            if (streamEl) streamEl.textContent = chatStreamBuf;
            else chatPopBodyEl.textContent = chatStreamBuf;
            chatPopBodyEl.scrollTop = chatPopBodyEl.scrollHeight;
          }
        } else if (ev.type === 'done') {
          chatWaiting = false;
          if (chatPopSendEl) chatPopSendEl.disabled = false;
          const finalTxt = String(ev.text || chatStreamBuf || '').trim();
          if (chatPopBodyEl && finalTxt) {
            const streamEl = chatPopBodyEl.querySelector('[data-gp-stream="1"]');
            if (streamEl) streamEl.textContent = finalTxt;
            else chatPopBodyEl.textContent = finalTxt;
            chatPopBodyEl.scrollTop = chatPopBodyEl.scrollHeight;
          }
          if (ev.mood && finalTxt) setAiMoodState(ev.mood, finalTxt, 5600);
          else render(true);
          sound.play('SPARKLE');
        } else if (ev.type === 'error') {
          chatWaiting = false;
          if (chatPopSendEl) chatPopSendEl.disabled = false;
          if (chatPopBodyEl) {
            const streamEl = chatPopBodyEl.querySelector('[data-gp-stream="1"]');
            if (streamEl) streamEl.textContent = '刚刚走神了一下，再说一遍好不好喵~';
            else chatPopBodyEl.textContent = '刚刚走神了一下，再说一遍好不好喵~';
            chatPopBodyEl.scrollTop = chatPopBodyEl.scrollHeight;
          }
          setAiMoodState('', '', 0);
        }
      },
      getTelemetry() {
        return probePageConfirmationTelemetry();
      },
      tryClickApproval(decision, kind = 'approval') {
        return tryClickVisibleApprovalButton(decision, kind);
      },
      getDebugState() {
        return {
          version: COMPOSER_VERSION,
          spriteCount: Object.keys(SPRITES).length,
          dockCount: document.querySelectorAll('#ag-gemini-pet-dock').length,
          customRightPx,
          customLiftPx,
          manualPose,
          tempMood,
          shakeScore: rigPhysics.getShakeScore(),
          dragging: rigPhysics.isDragging(),
          quotaInfo,
        };
      },
      destroy: destroySelf,
    };

    render(true);
    if (isSettingsDialogOpen()) settingsPanel.ensureSettingsMounted();
    return 'mounted';
  } catch (err) {
    return 'err:' + String(err && err.stack ? err.stack : err);
  }
}

if (typeof window !== 'undefined' && window.__GP_BOOT_STATE__) {
  const res = mountComposerPet(window.__GP_BOOT_SPRITES__, window.__GP_BOOT_STATE__);
  window.__GP_BOOT_RESULT__ = res;
}
