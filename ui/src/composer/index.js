import { STYLE_ID, COMPOSER_CSS } from './styles.js';
import {
  SETTINGS_SEC_ID,
  findComposerAnchor,
  getInputBoxForAnchor,
  isSettingsDialogOpen,
  fetchIdeQuotaMetrics,
  probePageConfirmationTelemetry,
  tryClickVisibleApprovalButton,
  focusConfirmationInPage,
} from './ag-adapter.js';
import { createPixelProps } from './pixel-props.js';
import { createRigPhysics } from './rig-physics.js';
import { createSettingsPanel } from './settings-panel.js';
import { createMeterPanel } from './meter-panel.js';
import { createMountSentinel } from './mount-sentinel.js';
import { createHeadAccessoryOverlay } from '../shared/head-accessory-overlay.js';
import {
  renderBubbleContentHtml,
  getPersonaSwitchPreview,
  spawnBubbleFxParticles,
} from '../shared/bubble-themes.js';
import { applySkinTokens } from '../skin-tokens.js';
import {
  escHtml as esc,
  stripSparkle,
  STATUS_LABELS,
  MAIN_SPRITE_MAP as MAIN_MAP,
  CHIBI_SPRITE_MAP as CHIBI_MAP,
} from '../shared/status-model.js';
import { createTurnCelebrationController } from '../shared/reaction-extractor.js';
import {
  renderApprovalStackHtml,
  createApprovalClickGuardState,
  syncApprovalFirstSeen,
  evaluateApprovalActionClick,
  APPROVAL_APPEAR_GUARD_MS,
  HIGH_RISK_ARM_WINDOW_MS,
} from '../shared/approval-card.js';
import {
  renderSentinelBadgesHtml,
  renderDebriefCardHtml,
  buildSentinelBadgeState,
  AMNESIA_AUTO_DISMISS_MS,
  makeCompactionKey,
} from '../shared/sentinel-badges.js';
import {
  createMavatarPetController,
  resolveMavatarMode,
} from '../shared/mavatar-pet.js';
import {
  createBongoPulseController,
  createBongoSheetController,
} from '../shared/bongo-typing.js';
import {
  createWorkPropOverlay,
  resolveWorkPropMode,
} from '../shared/bongo-prop-overlay.js';
import {
  hasLiveRigSprites,
  mapStatusToLiveRigPreset,
  getExprSpriteFile,
  getNextBlinkDelayMs,
  getNextEarTwitchDelayMs,
} from '../shared/live-rig.js';
import { createSoundSynth } from '../sound.js';
import {
  getNextAmbientDelayMs,
  canTriggerAmbient,
  AMBIENT_POOLS,
  pickAmbientLineAndPose,
} from '../companion.js';
import { COMPOSER_VERSION } from './version.js';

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
    if (
      window.__geminiComposerPet &&
      window.__geminiComposerPet.version === COMPOSER_VERSION &&
      (window.__geminiComposerPet.getDebugState?.()?.dockCount || 0) > 0
    ) {
      window.__geminiComposerPet.setState(initialState);
      return 'already-mounted';
    }
    try { window.__geminiComposerPet?.destroy?.(); } catch {}
    try {
      document.querySelectorAll('#ag-gemini-pet-dock').forEach((el) => {
        el.removeAttribute('data-gp-live');
        el.remove();
      });
      document.querySelectorAll('[data-gp-meter-live]').forEach((el) => el.remove());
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

    const liveRigEl = document.createElement('div');
    liveRigEl.className = 'lr-stage';
    liveRigEl.style.display = 'none';
    const liveTailEl = document.createElement('img');
    liveTailEl.className = 'lr-tail';
    const liveEarLEl = document.createElement('img');
    liveEarLEl.className = 'lr-ear-l';
    const liveEarREl = document.createElement('img');
    liveEarREl.className = 'lr-ear-r';
    const liveBodyEl = document.createElement('img');
    liveBodyEl.className = 'lr-body';
    liveBodyEl.alt = 'Gemini 娘';
    const liveExprEl = document.createElement('img');
    liveExprEl.className = 'lr-expr';
    liveExprEl.style.display = 'none';
    const liveBangsEl = document.createElement('img');
    liveBangsEl.className = 'lr-bangs';
    liveBangsEl.style.display = 'none';
    liveRigEl.appendChild(liveTailEl);
    liveRigEl.appendChild(liveEarLEl);
    liveRigEl.appendChild(liveEarREl);
    liveRigEl.appendChild(liveBodyEl);
    liveRigEl.appendChild(liveExprEl);
    liveRigEl.appendChild(liveBangsEl);
    let lastLiveRigSkin = '';
    let lastLiveBodyKey = '';
    let lastLiveExprKey = '';
    let isAutoBlinking = false;
    let blinkTimer = null;
    let blinkEndTimer = null;
    let earTwitchTimer = null;
    let earTwitchEndTimer = null;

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

    const sentinelEl = document.createElement('div');
    sentinelEl.className = 'gp-sentinel-slot';
    sentinelEl.style.display = 'none';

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
      dock.style.setProperty('--pet-accent', tok.accent);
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
    const celebrationCtrl = createTurnCelebrationController({
      autoHideMs: 7000,
      storage: typeof window !== 'undefined' ? window.sessionStorage : null,
      onChange: () => { if (isAlive()) render(true); },
    });
    toastEl.addEventListener('mouseenter', () => {
      ambHover = true;
      celebrationCtrl.setHover(true);
    });
    toastEl.addEventListener('mouseleave', () => {
      ambHover = false;
      celebrationCtrl.setHover(false);
    });

    mainEl.appendChild(shadowEl);
    mainEl.appendChild(mainImgEl);
    mainEl.appendChild(liveRigEl);
    mainEl.appendChild(rigEl);
    const mavatarCanvasEl = document.createElement('canvas');
    mavatarCanvasEl.className = 'gp-mavatar-canvas';
    mavatarCanvasEl.setAttribute('aria-hidden', 'true');
    const mavatarGrabCanvasEl = document.createElement('canvas');
    mavatarGrabCanvasEl.className = 'gp-mavatar-canvas gp-mavatar-grab';
    mavatarGrabCanvasEl.setAttribute('data-variant', 'grab_nape');
    mavatarGrabCanvasEl.setAttribute('aria-hidden', 'true');
    const composerBongoEl = document.createElement('div');
    composerBongoEl.className = 'gp-bongo-sheet';
    composerBongoEl.setAttribute('aria-hidden', 'true');
    const composerWorkProp = createWorkPropOverlay({ surface: 'composer' });
    const composerHeadAcc = createHeadAccessoryOverlay({ surface: 'composer' });
    function getPageConversationId() {
      try {
        const p = String(window.location?.pathname || '');
        const m = p.match(/\/c\/([a-zA-Z0-9_-]{8,96})/);
        if (m) return m[1];
        const h = String(window.location?.hash || '');
        const hm = h.match(/\/c\/([a-zA-Z0-9_-]{8,96})/);
        if (hm) return hm[1];
      } catch {}
      return '';
    }
    let lastSyncedPageConvId = '';
    function syncPageConversationToMeter(force = false) {
      const cid = getPageConversationId();
      if (!cid) return;
      if (force || cid !== lastSyncedPageConvId) {
        lastSyncedPageConvId = cid;
        sendCmd({ type: 'meterRefresh', conversationId: cid });
      }
    }
    const composerMeterPanel = createMeterPanel({
      dock,
      sendCmd,
      esc,
      getConversationId: getPageConversationId,
    });
    mainEl.appendChild(mavatarCanvasEl);
    mainEl.appendChild(mavatarGrabCanvasEl);
    mainEl.appendChild(composerBongoEl);
    mainEl.appendChild(composerWorkProp.el);
    mainEl.appendChild(composerHeadAcc.el);
    mainEl.appendChild(fxEl);

    let mavatarOrigin = 'http://127.0.0.1:47921';
    for (const u of Object.values(SPRITES)) {
      const m = String(u || '').match(/^(https?:\/\/127\.0\.0\.1:\d+)\//);
      if (m) { mavatarOrigin = m[1]; break; }
    }
    const decodeMavatarB64 = (archiveKey) => {
      const fallbackKey = String(archiveKey || '').endsWith('-grab-nape') ? '__mavatar/default-grab-nape' : '__mavatar/default';
      const b64 = SPRITES['__mavatar/' + archiveKey] || SPRITES[fallbackKey] || '';
      if (!b64) return null;
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    };
    const mavatarCtrl = createMavatarPetController({
      canvas: mavatarCanvasEl,
      grabCanvas: mavatarGrabCanvasEl,
      mavatarBaseUrl: mavatarOrigin + '/mavatar',
      resolveMavatarBytes: decodeMavatarB64,
      initialSkin: initialState?.settings?.skin || 'default',
      onReady: () => { if (isAlive()) render(true); },
      onFallback: () => { if (isAlive()) render(true); },
    });
    const onComposerPointerMove = (e) => {
      if (!isAlive() || !mavatarCanvasEl.isConnected) return;
      const rect = mavatarCanvasEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));
      mavatarCtrl.setPointer(nx, ny);
    };
    window.addEventListener('pointermove', onComposerPointerMove, { passive: true });
    stageEl.appendChild(chibisWrapEl);
    stageEl.appendChild(propsEl);
    stageEl.appendChild(mainEl);
    dock.appendChild(sentinelEl);
    dock.appendChild(stackEl);
    dock.appendChild(chatPopEl);
    dock.appendChild(toastEl);
    dock.appendChild(stageEl);

    let lastMainFile = '';
    const decodedComposerSprites = new Set();
    let lastReadyComposerMavatarMode = 'idle';
    function ensureComposerSpriteDecoded(src) {
      if (!src) return false;
      if (decodedComposerSprites.has(src)) return true;
      const probe = new Image();
      const markReady = () => {
        decodedComposerSprites.add(src);
        if (isAlive()) render(true);
      };
      probe.onload = () => {
        if (typeof probe.decode === 'function') probe.decode().then(markReady, markReady);
        else markReady();
      };
      probe.onerror = () => { decodedComposerSprites.add(src); };
      probe.src = src;
      return false;
    }
    let lastChibisSig = '';
    let lastStackSig = '';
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
    let petHovered = false;
    dock.addEventListener('mouseenter', () => {
      petHovered = true;
      if (currentState?.sentinel?.context?.state === 'AMNESIA_WINDOW') render(false);
    });
    dock.addEventListener('mouseleave', () => {
      petHovered = false;
      if (currentState?.sentinel?.context?.state === 'AMNESIA_WINDOW') render(false);
    });
    const seenConfs = new Map();
    const approvalGuardState = createApprovalClickGuardState();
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
    let pokeJellyUntil = 0;
    let pokeJellyTimer = null;
    let seenOnlineGreeting = false;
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
    let composerTypingUntil = 0;
    let composerTypingEndTimer = null;

    const composerBongoSheet = createBongoSheetController({ baseUrl: mavatarOrigin + '/sprites', cacheBust: 'bongo-v2' });
    let composerCodingSpriteActive = false;

    const composerBongoCtrl = createBongoPulseController({
      isActive: () => Boolean(
        isAlive() &&
        currentState?.settings?.displayMode !== 'desktop' &&
        !(currentState?.settings?.staticFocusMode) &&
        !(rigPhysics?.isDragging())
      ),
      onTap: (_idx, _total, hand) => {
        if (!composerCodingSpriteActive) composerWorkProp.tapPaw(hand);
        composerBongoSheet.tapForHand(hand);
      },
      onRest: () => {
        if (!composerCodingSpriteActive) composerWorkProp.setRest();
        composerBongoSheet.rest();
      },
      onSpark: (hand) => {
        if (!composerCodingSpriteActive) composerWorkProp.spawnSpark(hand);
      },
    });

    function triggerPokeJelly(withShySmile = true) {
      const now = Date.now();
      if (pokeJellyTimer) { clearTimeout(pokeJellyTimer); pokeJellyTimer = null; }
      pokeJellyUntil = now + 500;
      if (withShySmile) {
        mavatarCtrl.triggerPokeShy(2800);
      }
      render(true);
      pokeJellyTimer = setTimeout(() => {
        pokeJellyTimer = null;
        pokeJellyUntil = 0;
        if (isAlive()) render(true);
      }, 520);
    }

    function triggerHeadpat() {
      const now = Date.now();
      lastActivityAt = now;
      sound.play('PURR');
      clearTransientTimer();
      triggerPokeJelly(true);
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
      headpatUntil = now + 2800;
      render(true);
      headpatTimer = setTimeout(() => {
        headpatTimer = null;
        if (isAlive()) render(true);
      }, 2850);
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
      if (celebrationCtrl.isActive() && !currentState?.subagents?.length && currentState?.main?.status === 'celebrating') {
        celebrationCtrl.dismiss();
        return;
      }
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
      liveRigEl,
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
      onPokeEffect: () => triggerPokeJelly(true),
      onDragMotion: (m) => mavatarCtrl.setDragMotion(m),
      isAiActive: () => isAiBusyNow(),
      onLandBounce: (ms) => {
        seenOnlineGreeting = true;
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
      const now = Date.now();
      lastActivityAt = now;
      if (currentState?.settings?.typingSync === false) return;
      if (currentState?.settings?.staticFocusMode) return;
      const wasComposerTyping = now < composerTypingUntil;
      composerTypingUntil = now + 2200;
      if (composerTypingEndTimer) clearTimeout(composerTypingEndTimer);
      composerTypingEndTimer = setTimeout(() => {
        composerTypingEndTimer = null;
        if (isAlive() && Date.now() >= composerTypingUntil - 20) render(true);
      }, 2250);
      if (!wasComposerTyping && !rigPhysics?.isDragging()) {
        render(true);
      }
      composerBongoCtrl.notifyInput();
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

    function mountDockToAnchor(anchor) {
      if (!anchor) return false;
      if (dock.parentElement !== anchor) {
        try {
          const cs = getComputedStyle(anchor);
          if (cs.position === 'static') anchor.style.position = 'relative';
        } catch {}
        anchor.appendChild(dock);
        currentAnchor = anchor;
      }
      try { composerMeterPanel.attachToAnchor(anchor); } catch {}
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

    const sentinel = createMountSentinel({
      findAnchor: findComposerAnchor,
      isConnected: () => dock.isConnected,
      mountToAnchor: mountDockToAnchor,
      debounceMs: 120,
    });

    function ensureMounted(reason = 'render') {
      if (!isAlive()) { destroySelf(); return false; }
      sweepForeignDocks();
      const ok = sentinel.probe(reason);
      if (ok && currentAnchor && !composerMeterPanel.el.isConnected) {
        try { composerMeterPanel.attachToAnchor(currentAnchor); } catch {}
      }
      if (ok) syncPageConversationToMeter(false);
      return ok;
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
      onPersonaPreview: (toneId) => {
        const pv = getPersonaSwitchPreview(toneId);
        setTempReaction('happy', pv.text, 3400, '');
        spawnBubbleFxParticles(mainEl, pv.fx);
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
      if (typeof displayLine === 'string' && displayLine.includes('Gemini 娘已上线')) {
        if (seenOnlineGreeting) {
          displayLine = '正在待机，随时叫我喵~';
        } else {
          seenOnlineGreeting = true;
        }
      } else if (main.active || (rawStatus && rawStatus !== 'idle')) {
        seenOnlineGreeting = true;
      }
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
          poseKey = 'grab_nape';
          displayLine = '呜哇哇别拎人家后颈皮嘛 >_<';
          fxChar = '💦';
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

      const ctxSnap = currentState.sentinel?.context;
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
          if (isAlive()) render(true);
        }, AMNESIA_AUTO_DISMISS_MS);
      }
      const badgeOpts = {
        dismissedCompactionAt,
        dismissedCompactionKey,
        amnesiaUiExpired,
      };
      const sentinelBadgeState = buildSentinelBadgeState(currentState, badgeOpts);
      const sentinelUiSig = sentinelBadgeState.digest + '|' + (debriefExpanded ? '1' : '0');
      const confKeyList = pendingConfs.map((c) => `${c.id}:${c.remindCount || 0}:${c.canQuickAction}:${c.elapsedSec || 0}`);
      const celebrateBubble = celebrationCtrl.sync(main, { hovered: ambHover });
      const sig = JSON.stringify({
        h: headpat, pk: poseKey, dl: displayLine, fx: fxChar, b: bubbleCollapsed,
        m: main, s: subs, d: cfg.displayMode, p: cfg.praiseMode, sk: cfg.skin || 'default',
        ha: cfg.headAccessory || 'auto',
        pp: cfg.pixelProps === true,
        mp: manualPose, dr: dragging && dragMoved, lf: customLiftPx > 28,
        wl: walkingDir, lb: isLanding, pj: pokeJellyUntil > now, fl: flipLeft, ap: animPhase,
        pc: confKeyList, cpo: chatPopOpen, ab: activeAmbient ? activeAmbient.id : '',
        cb: celebrateBubble.visible ? `${celebrateBubble.turnId}:${celebrateBubble.text}` : '',
        cw: chatWaiting, am: aiMood, au: aiMoodUntil > now, sn: sentinelUiSig,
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

      if (sentinelUiSig !== lastSentinelUiSig) {
        lastSentinelUiSig = sentinelUiSig;
        const sentinelHtml =
          renderSentinelBadgesHtml({ surface: 'composer', state: currentState, badgeOpts }) +
          renderDebriefCardHtml({ surface: 'composer', state: currentState, expanded: debriefExpanded });
        if (!sentinelHtml) {
          sentinelEl.style.display = 'none';
          sentinelEl.innerHTML = '';
        } else {
          sentinelEl.style.display = '';
          sentinelEl.innerHTML = sentinelHtml;
          sentinelEl.querySelectorAll('[data-gp-amnesia-close]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              dismissedCompactionAt = lastSeenCompactionAt || Number(currentState?.sentinel?.context?.lastCompactionAt || 0) || 1;
              dismissedCompactionKey = lastSeenCompactionKey || makeCompactionKey(currentState?.sentinel?.context);
              if (dismissedCompactionKey) {
                try { window.sessionStorage?.setItem('gp_seen_compaction_key', dismissedCompactionKey); } catch {}
              }
              render(true);
            });
          });
          sentinelEl.querySelectorAll('[data-gp-anchor-copy]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const txt = btn.getAttribute('data-gp-anchor-copy') || '';
              if (txt && navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
            });
          });
          sentinelEl.querySelectorAll('[data-gp-sentinel-copy]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const txt = btn.getAttribute('data-gp-sentinel-copy') || '';
              if (txt && navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
            });
          });
          sentinelEl.querySelectorAll('[data-gp-sentinel-snooze]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              sendCmd({ type: 'sentinelSnooze', durationMs: 90000 });
            });
          });
          sentinelEl.querySelectorAll('[data-gp-duty-toggle]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              debriefExpanded = !debriefExpanded;
              render(true);
            });
          });
          sentinelEl.querySelectorAll('[data-gp-duty-ack]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              debriefExpanded = false;
              sendCmd({ type: 'dutyAck' });
            });
          });
        }
      }

      const stackSig = JSON.stringify(pendingConfs);
      if (stackSig !== lastStackSig) {
        lastStackSig = stackSig;
        syncApprovalFirstSeen(pendingConfs, now, approvalGuardState);
        if (!pendingConfs.length) {
          stackEl.style.display = 'none';
          stackEl.innerHTML = '';
        } else {
          stackEl.style.display = '';
          stackEl.innerHTML = renderApprovalStackHtml({
            surface: 'composer',
            items: pendingConfs,
            maxVisible: 4,
            guardState: approvalGuardState,
            nowMs: now,
          });
          setTimeout(() => {
            if (!isAlive()) return;
            stackEl.querySelectorAll('.gp-card-act.allow.is-cooling').forEach((b) => b.classList.remove('is-cooling'));
          }, APPROVAL_APPEAR_GUARD_MS + 20);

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
              if (id) {
                btn.disabled = true;
                sendCmd({ type: 'confirmationFocus', id });
                setTimeout(() => {
                  if (isAlive() && btn.isConnected) btn.disabled = false;
                }, 1200);
              }
            });
          });
          stackEl.querySelectorAll('[data-gpc-act]').forEach((btn) => {
            btn.addEventListener('mousedown', (e) => e.stopPropagation());
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              const id = btn.getAttribute('data-gpc-id');
              const decision = btn.getAttribute('data-gpc-act');
              if (id && decision) {
                const card = btn.closest('.gp-card');
                const riskLevel = card?.getAttribute('data-risk') || 'low';
                const check = evaluateApprovalActionClick({
                  confId: id,
                  decision,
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
                      if (!isAlive() || btn.disabled) return;
                      if (Date.now() > (approvalGuardState.armedUntil.get(id) || 0)) {
                        btn.classList.remove('is-armed');
                        btn.textContent = prevTxt;
                      }
                    }, HIGH_RISK_ARM_WINDOW_MS + 30);
                  }
                  return;
                }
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
      let usedDefaultSkinFallback = false;
      const STYLE_A_STOPGAP = {
        'compact.webp': 'reading.webp',
        'grab-nape.webp': 'grab-nape-squint.webp',
      };
      const resolvedMainFile = STYLE_A_STOPGAP[mainFile] || mainFile;
      const resolveMainSpriteSafe = (rawFile) => {
        const file = STYLE_A_STOPGAP[rawFile] || rawFile;
        if (activeSkin !== 'default') {
          const prefix = 'skins/' + activeSkin + '/';
          if (SPRITES[prefix + file]) return SPRITES[prefix + file];
          if (file === 'edge_left_peek.webp' && SPRITES[prefix + 'edge_right_peek.webp']) {
            mirrorSprite = true;
            return SPRITES[prefix + 'edge_right_peek.webp'];
          }
          if (file === 'mini.webp') {
            if (SPRITES[prefix + 'reading.webp']) return SPRITES[prefix + 'reading.webp'];
          }
          // Fall back to default skin's matching action sprite before falling back to idle
          if (SPRITES[file]) {
            usedDefaultSkinFallback = true;
            return SPRITES[file];
          }
          if (SPRITES[prefix + 'idle.webp']) return SPRITES[prefix + 'idle.webp'];
        }
        if (SPRITES[file]) return SPRITES[file];
        if (file === 'edge_left_peek.webp' && SPRITES['edge_right_peek.webp']) {
          mirrorSprite = true;
          return SPRITES['edge_right_peek.webp'];
        }
        if (file === 'mini.webp') {
          return SPRITES['reading.webp'] || SPRITES['idle.webp'] || '';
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
            const rawSkinPose = isPraised ? 'happy.webp' : (MAIN_MAP[s.status] || 'thinking.webp');
            const skinPose = STYLE_A_STOPGAP[rawSkinPose] || rawSkinPose;
            const csrc = activeSkin !== 'default'
              ? (SPRITES['skins/' + activeSkin + '/' + skinPose] || SPRITES['skins/' + activeSkin + '/idle.webp'] || SPRITES[skinPose] || '')
              : (SPRITES[skinPose] || SPRITES['idle.webp'] || '');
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

      const isCelebratingReaction = !dragging && !headpat && !hasTemp && celebrateBubble.visible;
      const isApprovalWait = !dragging && !headpat && !hasTemp && main.status === 'waiting_approval';
      const showAmbient = Boolean(activeAmbient && !dragging && !headpat && !hasTemp && !isApprovalWait && !isCelebratingReaction);
      const showToast = !chatPopOpen && ((dragging && dragMoved) || headpat || hasTemp || isPraising || isCelebratingReaction || isApprovalWait || showAmbient);
      const toastLine = isPraising && !dragging && !headpat && !hasTemp
        ? (main.praiseLine || '辛苦啦～摸摸头夸奖喵✦')
        : isApprovalWait
        ? (main.actionText || '⏳ 有操作正在等待 Allow/Reject 审批确认喵！')
        : isCelebratingReaction
        ? celebrateBubble.text
        : showAmbient
        ? activeAmbient.text
        : (headpat && currentState?.memory?.quip && Math.random() < 0.35)
        ? currentState.memory.quip
        : displayLine;
      const toastMood =
        (!isCelebratingReaction && typeof toastLine === 'string' && toastLine.indexOf('📊') >= 0)
          ? 'token'
          : (isApprovalWait || poseKey === 'tired' || poseKey === 'redhot' || poseKey === 'dizzy' || main.status === 'error')
          ? 'warn'
          : (headpat || isPraising || isCelebratingReaction || poseKey === 'pat' || poseKey === 'coaxed' || poseKey === 'praising' || poseKey === 'happy')
          ? 'praise'
          : 'soft';

      if (showToast) {
        syncChatPopAccent();
        const wasHidden = toastEl.style.display === 'none';
        const cleanToastLine = stripSparkle(toastLine);
        toastEl.style.display = '';
        toastEl.setAttribute('data-mood', toastMood);
        if (toastTxtEl.getAttribute('data-raw-msg') !== cleanToastLine) {
          toastTxtEl.setAttribute('data-raw-msg', cleanToastLine);
          toastTxtEl.innerHTML = renderBubbleContentHtml(cleanToastLine, { escHtml: esc });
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

      const isComposerTypingNow = !cfg.staticFocusMode && cfg.typingSync !== false && now < composerTypingUntil && !(dragging && dragMoved) && !headpat && walkingDir === 0;
      const mavatarMode = resolveMavatarMode(poseKey, {
        isDragging: dragging && dragMoved && shakeScore < 5,
        headpat,
        isTyping: isComposerTypingNow,
        isWalking: walkingDir !== 0,
        hasOverrideSprite: Boolean(resolvedMainFile),
        overrideSprite: resolvedMainFile,
      });
      mavatarCtrl.setSkin(activeSkin);

      if (!(dragging && dragMoved) && mainImgEl.style.display !== '') mainImgEl.style.display = '';
      const spriteKey = activeSkin + ':' + resolvedMainFile;
      if (spriteKey !== lastMainFile) {
        const prevFile = lastMainFile.split(':')[1] || '';
        lastMainFile = spriteKey;
        mainImgEl.src = mainSrc;
        const isIdleBlink = (f) => f === 'idle.webp' || f === 'idle-2.webp' || f === 'idle-3.webp';
        if (!(dragging && dragMoved) && prevFile && !(isIdleBlink(prevFile) && isIdleBlink(resolvedMainFile))) {
          mainImgEl.classList.remove('gp-state-settle');
          requestAnimationFrame(() => {
            if (isAlive() && !rigPhysics.isDragging()) {
              mainImgEl.classList.add('gp-state-settle');
            }
          });
        }
      }
      mainImgEl.classList.toggle('gp-sprite-fallback', usedDefaultSkinFallback);

      const mainImgReady = Boolean(mainSrc) && (
        (mainImgEl.complete && mainImgEl.naturalWidth > 0 && mainImgEl.src === mainSrc) ||
        ensureComposerSpriteDecoded(mainSrc)
      );
      if (mavatarMode && mavatarCtrl.isReadyForMode(mavatarMode)) {
        lastReadyComposerMavatarMode = mavatarMode;
      }
      const effectiveMavatarMode = (!mavatarMode && !mainImgReady && lastReadyComposerMavatarMode && mavatarCtrl.isReadyForMode(lastReadyComposerMavatarMode))
        ? lastReadyComposerMavatarMode
        : mavatarMode;
      const effActivity = isComposerTypingNow ? 'coding' : poseKey;
      if (effectiveMavatarMode === 'stretch') mainClasses.push('gp-stretch');
      const draggingNow = Boolean((dragging && dragMoved) || effectiveMavatarMode === 'grab_nape');
      const propMode = resolveWorkPropMode(effActivity, {
        isDragging: draggingNow,
        isTyping: isComposerTypingNow,
        isWalking: walkingDir !== 0,
        headpat,
      });
      const instantHideProp = draggingNow || walkingDir !== 0 || headpat;
      const codingSpriteActive = propMode === 'coding' && !instantHideProp;
      composerCodingSpriteActive = codingSpriteActive;
      const useMavatarNow = Boolean(effectiveMavatarMode) && !codingSpriteActive && mavatarCtrl.isReadyForMode(effectiveMavatarMode);
      mavatarCtrl.setMode(codingSpriteActive ? null : effectiveMavatarMode, { activity: effActivity });
      composerWorkProp.update({
        mode: codingSpriteActive ? 'none' : propMode,
        skin: activeSkin,
        instantHide: instantHideProp,
        staticFocus: Boolean(cfg.staticFocusMode),
      });
      composerHeadAcc.update({
        setting: cfg.headAccessory || 'auto',
        status: main.status || 'idle',
        skin: activeSkin,
        instantHide: instantHideProp || codingSpriteActive,
      });
      if (effectiveMavatarMode === 'working' || effectiveMavatarMode === 'thinking' || propMode !== 'none') {
        mainClasses.push('gp-focus-calm');
      }
      if (codingSpriteActive) mainClasses.push('gp-has-bongo-sheet');
      composerBongoEl.classList.toggle('is-active', codingSpriteActive);
      composerBongoEl.classList.toggle('is-static', Boolean(cfg.staticFocusMode));
      composerBongoSheet.sync({
        el: composerBongoEl,
        skin: activeSkin,
        staticFocus: Boolean(cfg.staticFocusMode) || instantHideProp,
      });
      composerBongoCtrl.syncCodingActive(codingSpriteActive && !cfg.staticFocusMode);
      if (pokeJellyUntil > now && !draggingNow) mainClasses.push('gp-poke-jelly');
      if (useMavatarNow) mainClasses.push('gp-has-mavatar');

      mainEl.className = mainClasses.join(' ');
      const resolveLiveFile = (f) => (activeSkin !== 'default' ? SPRITES['skins/' + activeSkin + '/' + f] : SPRITES[f]) || '';
      const skinHasLiveRig = hasLiveRigSprites(resolveLiveFile);
      const livePreset = mapStatusToLiveRigPreset(poseKey, {
        headpat,
        dragging: dragging && dragMoved,
        overrideSprite: mainFile,
      });
      const useLiveRigNow = false;

      if (!(dragging && dragMoved)) {
        shadowEl.style.display = customLiftPx > 12 ? 'none' : '';
        shadowEl.style.transform = '';
        shadowEl.style.opacity = '';
        if (rigEl.style.display !== 'none') rigEl.style.display = 'none';
      }

      if (useLiveRigNow) {
        if (mainImgEl.style.display !== 'none') mainImgEl.style.display = 'none';
        if (liveRigEl.style.display !== '') liveRigEl.style.display = '';
        if (lastLiveRigSkin !== activeSkin) {
          lastLiveRigSkin = activeSkin;
          liveTailEl.src = resolveLiveFile('live-tail.webp');
          liveEarLEl.src = resolveLiveFile('live-ear-l.webp');
          liveEarREl.src = resolveLiveFile('live-ear-r.webp');
          liveBangsEl.src = resolveLiveFile('live-bangs.webp');
          lastLiveBodyKey = '';
          lastLiveExprKey = '';
        }
        const effExpr = (isAutoBlinking && livePreset.expr === 'idle') ? 'blink' : livePreset.expr;
        const isIdleFace = effExpr === 'idle';
        const bodyKey = activeSkin + ':' + (isIdleFace ? 'live-body.webp' : 'live-body-blank.webp');
        if (bodyKey !== lastLiveBodyKey) {
          lastLiveBodyKey = bodyKey;
          liveBodyEl.src = resolveLiveFile(isIdleFace ? 'live-body.webp' : 'live-body-blank.webp');
        }
        const exprFile = isIdleFace ? '' : getExprSpriteFile(effExpr);
        const exprKey = activeSkin + ':' + exprFile;
        if (exprKey !== lastLiveExprKey) {
          lastLiveExprKey = exprKey;
          if (exprFile) {
            liveExprEl.src = resolveLiveFile(exprFile);
            liveExprEl.style.display = '';
            liveBangsEl.style.display = '';
          } else {
            liveExprEl.style.display = 'none';
            liveBangsEl.style.display = 'none';
          }
        }
        liveRigEl.setAttribute('data-expr', effExpr);
        liveRigEl.setAttribute('data-ear', livePreset.earMode);
        liveRigEl.setAttribute('data-tail', livePreset.tailMode);
        liveRigEl.style.transform = Math.abs(livePreset.headTiltDeg) > 0.05
          ? ('rotate(' + livePreset.headTiltDeg.toFixed(1) + 'deg)')
          : '';
      } else {
        if (liveRigEl.style.display !== 'none') liveRigEl.style.display = 'none';
      }
      if (fxChar) {
        fxEl.style.display = '';
        fxEl.textContent = fxChar;
      } else {
        fxEl.style.display = 'none';
      }

      if (!(dragging && dragMoved)) {
        mainEl.style.transform = '';
        mainEl.style.transformOrigin = '';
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
      if (!dock.isConnected) sentinel.scheduleProbe('dom_mutation');
      if (moTimer) return;
      moTimer = setTimeout(() => {
        moTimer = null;
        if (!isAlive()) { destroySelf(); return; }
        sweepForeignDocks();
        if (!dock.isConnected && sentinel.probe('dom_mutation')) render(true);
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
      syncPageConversationToMeter(false);
      try {
        sendCmd({ type: 'pageTelemetry', ...probePageConfirmationTelemetry() });
      } catch {}
    }
    const onRouteChange = () => {
      if (!isAlive()) return;
      syncPageConversationToMeter(false);
    };
    const telTicker = setInterval(reportTelemetry, 2500);
    window.addEventListener('focus', reportTelemetry);
    window.addEventListener('blur', reportTelemetry);
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    setTimeout(reportTelemetry, 600);

    function scheduleAutoBlink() {
      if (!isAlive()) return;
      if (blinkTimer) clearTimeout(blinkTimer);
      blinkTimer = setTimeout(() => {
        blinkTimer = null;
        if (!isAlive()) return;
        if (!document.hidden && !rigPhysics.isDragging() && liveRigEl.style.display !== 'none' && liveRigEl.getAttribute('data-expr') === 'idle') {
          isAutoBlinking = true;
          render(false);
          if (blinkEndTimer) clearTimeout(blinkEndTimer);
          blinkEndTimer = setTimeout(() => {
            blinkEndTimer = null;
            isAutoBlinking = false;
            if (isAlive()) render(false);
          }, 150);
        }
        scheduleAutoBlink();
      }, getNextBlinkDelayMs());
    }
    scheduleAutoBlink();

    function scheduleEarTwitch() {
      if (!isAlive()) return;
      if (earTwitchTimer) clearTimeout(earTwitchTimer);
      earTwitchTimer = setTimeout(() => {
        earTwitchTimer = null;
        if (!isAlive()) return;
        if (!document.hidden && !rigPhysics.isDragging() && liveRigEl.style.display !== 'none' && liveRigEl.getAttribute('data-ear') === 'idle') {
          const cls = Math.random() < 0.5 ? 'lr-twitch-l' : 'lr-twitch-r';
          liveRigEl.classList.remove('lr-twitch-l', 'lr-twitch-r');
          void liveRigEl.offsetWidth;
          liveRigEl.classList.add(cls);
          if (earTwitchEndTimer) clearTimeout(earTwitchEndTimer);
          earTwitchEndTimer = setTimeout(() => {
            earTwitchEndTimer = null;
            liveRigEl.classList.remove('lr-twitch-l', 'lr-twitch-r');
          }, 360);
        }
        scheduleEarTwitch();
      }, getNextEarTwitchDelayMs());
    }
    scheduleEarTwitch();

    let destroyedSelf = false;
    function destroySelf() {
      if (destroyedSelf) return;
      destroyedSelf = true;
      try { if (blinkTimer) clearTimeout(blinkTimer); } catch {}
      try { if (blinkEndTimer) clearTimeout(blinkEndTimer); } catch {}
      try { if (earTwitchTimer) clearTimeout(earTwitchTimer); } catch {}
      try { if (earTwitchEndTimer) clearTimeout(earTwitchEndTimer); } catch {}
      try { if (ambientTimer) clearTimeout(ambientTimer); } catch {}
      try { if (ambExpireTimer) clearTimeout(ambExpireTimer); } catch {}
      try { if (pendingHoldTimer) clearTimeout(pendingHoldTimer); } catch {}
      try { if (tempTimer) clearTimeout(tempTimer); } catch {}
      try { if (headpatTimer) clearTimeout(headpatTimer); } catch {}
      try { if (landTimer) clearTimeout(landTimer); } catch {}
      try { if (pokeJellyTimer) clearTimeout(pokeJellyTimer); } catch {}
      try { if (aiMoodTimer) clearTimeout(aiMoodTimer); } catch {}
      try { if (walkFinishTimer) clearTimeout(walkFinishTimer); } catch {}
      try { if (walkStepTimer) clearInterval(walkStepTimer); } catch {}
      try { clearInterval(exprTicker); } catch {}
      try { clearInterval(quotaTicker); } catch {}
      try { clearInterval(telTicker); } catch {}
      try { window.removeEventListener('focus', reportTelemetry); } catch {}
      try { window.removeEventListener('blur', reportTelemetry); } catch {}
      try { window.removeEventListener('popstate', onRouteChange); } catch {}
      try { window.removeEventListener('hashchange', onRouteChange); } catch {}
      try { window.removeEventListener('pointermove', onComposerPointerMove); } catch {}
      try { if (composerTypingEndTimer) clearTimeout(composerTypingEndTimer); } catch {}
      try { composerBongoCtrl.stop(); } catch {}
      try { composerMeterPanel.destroy(); } catch {}
      try { mavatarCtrl.destroy(); } catch {}
      try { celebrationCtrl.dispose(); } catch {}
      try { sentinel.destroy(); } catch {}
      try { if (amnesiaFadeTimer) clearTimeout(amnesiaFadeTimer); } catch {}
      try { rigPhysics.cleanup(); } catch {}
      try { if (moTimer) clearTimeout(moTimer); } catch {}
      try { mo.disconnect(); } catch {}
      try { if (boundInputBox) boundInputBox.removeEventListener('input', onComposerInput, true); } catch {}
      try { dock.removeAttribute('data-gp-live'); dock.remove(); } catch {}
      if (isAlive()) {
        try { document.getElementById(SETTINGS_SEC_ID)?.remove(); } catch {}
        try { document.getElementById(STYLE_ID)?.remove(); } catch {}
        try { if (window.__geminiComposerPetInst === INSTANCE_ID) window.__geminiComposerPetInst = null; } catch {}
        try { if (window.__geminiComposerPet?.destroy === destroySelf) window.__geminiComposerPet = null; } catch {}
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
        if (next?.meter) composerMeterPanel.update(next.meter);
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
        if (composerMeterPanel.handleEvent(ev)) return;
        if (settingsPanel?.handleEvent?.(ev)) return;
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
      focusConfirmation(kind = 'plan_review') {
        return focusConfirmationInPage(kind);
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
          mavatarReady: mavatarCtrl.isReady(),
          mavatarError: mavatarCtrl.getLastError(),
          quotaInfo,
          sentinel: sentinel.getSnapshot(),
        };
      },
      destroy: destroySelf,
    };

    if (initialState?.meter) composerMeterPanel.update(initialState.meter);
    syncPageConversationToMeter(true);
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
