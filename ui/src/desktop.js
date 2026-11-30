import {
  STATUS_LABELS,
  MAIN_SPRITE_MAP,
  renderMainGeminiImg,
  renderChibiImg,
  escHtml,
} from './avatar.js';
import { createSoundSynth } from './sound.js';
import {
  getNextAmbientDelayMs,
  canTriggerAmbient,
  AMBIENT_POOLS,
  pickAmbientLineAndPose,
} from './companion.js';

const stageEl = document.getElementById('stage');
let lastState = null;
let lastKey = '';
let headpatUntil = 0;
let collapsedBubble = false;
let isPeeking = false;
let currentScale = 1.0;
let desktopPose = '';
let desktopTempSprite = '';
let desktopTempText = '';
let desktopTempUntil = 0;
let isDraggingHost = false;
let rigSquint = false;
let typingPulseUntil = 0;
let lastVisionTs = 0;
let lastBreakToastTs = 0;
let powerSaveActive = false;

// Chat window state
let chatOpen = false;
let activeSessionId = '';
let activeRequestId = '';
let chatMessages = [];
let chatWaiting = false;
let chatStreamText = '';
let chatAbortCtrl = null;
let chatDraftText = '';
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
  for (const sel of ['#approvalStack', '#dragHandle', '#chatPanel', '#petBody', '.toolbar', '.chibis']) {
    const el = document.querySelector(sel);
    if (!el) continue;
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

function setChatOpen(nextOpen, focusInput = true) {
  chatOpen = Boolean(nextOpen);
  postHost({ type: 'chatOpen', open: chatOpen, panelHeight: panelH });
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
  }
  render(lastState, true);
  if (chatOpen && focusInput) {
    setTimeout(() => {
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
  chatWaiting = true;
  chatStreamText = '';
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
          desktopTempSprite = data.sprite;
          desktopTempText = chatStreamText || desktopTempText;
          desktopTempUntil = Date.now() + 6500;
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
          desktopTempSprite = data.sprite;
          desktopTempText = finalText;
          desktopTempUntil = Date.now() + 6500;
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
  const main = lastState.main || {};
  const subs = lastState.subagents || [];
  const headpat = Date.now() < headpatUntil;
  const hasDesktopTemp = Date.now() < desktopTempUntil && desktopTempSprite;
  const body = document.getElementById('petBody');
  if (body && !isDraggingHost) {
    body.innerHTML = renderMainGeminiImg(
      main.status,
      headpat,
      resolveSrc,
      isPeeking,
      subs.length > 0,
      hasDesktopTemp ? desktopTempSprite : ''
    );
  }
}

function scheduleAmbient() {
  if (ambientTimer) clearTimeout(ambientTimer);
  const activity = lastState?.settings?.bubbleActivity || 'normal';
  const delay = getNextAmbientDelayMs(activity);
  ambientTimer = setTimeout(() => {
    try {
      const main = lastState?.main || {};
      const ok = canTriggerAmbient({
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
      if (ok && lastState && !collapsedBubble && Date.now() > desktopTempUntil && Date.now() > headpatUntil) {
        const preset = lastState?.settings?.tonePreset || 'catgirl';
        const pool = AMBIENT_POOLS[preset] || AMBIENT_POOLS.catgirl;
        const picked = pickAmbientLineAndPose(pool, lastAmbient);
        lastAmbient = { lastLine: picked.text, lastPose: picked.pose };
        desktopTempSprite = MAIN_SPRITE_MAP[picked.pose] || 'idle.webp';
        desktopTempText = picked.text;
        desktopTempUntil = Date.now() + 5500;
        render(lastState, true);
        setTimeout(() => {
          if (Date.now() >= desktopTempUntil - 20) render(lastState, true);
        }, 5600);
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
        const img = document.querySelector('#petBody .pet-sprite');
        if (img) {
          const tx = Number(msg.dx || 0) * 1.4;
          const ty = Number(msg.dy || 0) * 1.2;
          const rot = Number(msg.dx || 0) * 0.9;
          img.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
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
        if (lastState?.settings?.typingSync !== false) {
          const now = Date.now();
          const wasActive = now < typingPulseUntil;
          typingPulseUntil = now + 1500;
          if (!wasActive) {
            render(lastState, true);
            setTimeout(() => { if (Date.now() >= typingPulseUntil - 20) render(lastState, true); }, 1550);
          }
        }
      }
    } catch {}
  });
}

window.addEventListener('blur', () => {
  if (chatOpen && !chatWaiting) {
    setChatOpen(false, false);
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
  sendSettings({ scale: currentScale });
}, { passive: false });

function render(state, force = false) {
  if (!state) return;
  lastState = state;
  const cfg = state.settings || {};
  if (typeof cfg.scale === 'number') {
    currentScale = cfg.scale;
    stageEl.style.transform = 'scale(' + currentScale + ')';
  }
  const headpat = Date.now() < headpatUntil;
  const nowTs = Date.now();
  const main = state.main || {};

  if (state.visionResult && state.visionResult.ts && state.visionResult.ts !== lastVisionTs) {
    lastVisionTs = state.visionResult.ts;
    desktopTempSprite = 'vision-peek.webp';
    desktopTempText = state.visionResult.text;
    desktopTempUntil = nowTs + 9000;
  } else if (state.energy?.breakDue && nowTs - lastBreakToastTs > 600000) {
    lastBreakToastTs = nowTs;
    desktopTempSprite = 'pomodoro-tea.webp';
    desktopTempText = '主人已经连续专注 ' + state.energy.workMinutes + ' 分钟啦，起身喝口水伸个懒腰喵💧';
    desktopTempUntil = nowTs + 8000;
  }

  postHost({ type: 'sleepState', sleeping: main.status === 'sleeping' });
  postHost({ type: 'agentState', active: Boolean(main.active) });
  postHost({ type: 'syncAttach', attach: cfg.desktopAttach !== false });
  if (Array.isArray(cfg.processBlacklist)) {
    postHost({ type: 'syncBlacklist', list: cfg.processBlacklist });
  }

  const pendingList = Array.isArray(state.pendingConfirmations) ? state.pendingConfirmations : [];
  const topApproval = pendingList.find((x) => x.kind === 'approval');
  const amb = state.ambientBubble && (!state.ambientBubble.expiresAt || nowTs < state.ambientBubble.expiresAt) ? state.ambientBubble : null;
  const activeAmbient = amb && !topApproval && !chatOpen && !isDraggingHost && !headpat ? amb : null;
  if (activeAmbient && window.__gpLastAmbientId !== activeAmbient.id) {
    window.__gpLastAmbientId = activeAmbient.id;
    desktopTempUntil = 0;
    if (cfg.soundEnabled !== false) {
      const m = activeAmbient.mood;
      sound.play(m === 'redhot' || m === 'puffed' ? 'ANGRY' : (m === 'pat' || m === 'coaxed' ? 'PURR' : (m === 'celebrating' ? 'SPARKLE' : 'CHIME')));
    }
    const remMs = Math.max(1200, (activeAmbient.expiresAt || (nowTs + 8500)) - nowTs);
    if (window.__gpAmbTimer) clearTimeout(window.__gpAmbTimer);
    window.__gpAmbTimer = setTimeout(() => {
      if (!window.__gpAmbHover) render(lastState, true);
    }, remMs + 120);
  }

  const hasDesktopTemp = nowTs < desktopTempUntil && desktopTempSprite;
  const isTyping = nowTs < typingPulseUntil && !main.active && !headpat && !isDraggingHost && !chatOpen;
  const overrideSprite = hasDesktopTemp
    ? desktopTempSprite
    : topApproval && !headpat && !isDraggingHost
    ? 'approval-wave.webp'
    : activeAmbient?.sprite
    ? activeAmbient.sprite
    : isTyping
    ? 'typing-bongo.webp'
    : (desktopPose === 'loaf' ? 'loaf.webp' : desktopPose === 'float' ? 'float.webp' : '');
  const key = JSON.stringify({
    h: headpat, pk: isPeeking, c: collapsedBubble, ov: overrideSprite, dp: desktopPose,
    dg: isDraggingHost, sq: rigSquint, tp: isTyping, sk: cfg.skin || 'default',
    co: chatOpen, cw: chatWaiting, cm: chatMessages.length, cs: chatStreamText,
    as: activeSessionId, pw: panelW, ph: panelH,
    m: state.main, s: state.subagents, p: cfg.praiseMode, af: state.affinity?.label,
    on: state.chatOnline, tn: cfg.tonePreset, pc: pendingList.map((x) => x.id + ':' + x.remindCount + ':' + x.canQuickAction),
    ab: activeAmbient ? activeAmbient.id : '',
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
  const label = isDraggingHost ? '被拎起来啦' : isTyping ? '一起敲代码' : (STATUS_LABELS[hasDesktopTemp ? (desktopTempSprite.replace('.webp', '')) : (desktopPose || main.status)] || STATUS_LABELS[main.status] || main.status || '待机');
  const bubbleMsg = isDraggingHost
    ? (rigSquint ? '呜哇哇快放手嘛＞﹏＜（小脚乱蹬中）' : '被主人提溜起来啦喵！快放我回去～💦')
    : headpat
    ? (state.memory?.quip || '呼噜噜…再摸一下喵～')
    : hasDesktopTemp
    ? desktopTempText
    : activeAmbient
    ? activeAmbient.text
    : isTyping
    ? '哒哒哒…陪主人一起飞速敲代码中✦'
    : (desktopPose === 'loaf' ? '趴在桌面上暖呼呼地打盹喵～' : desktopPose === 'float' ? '反重力悬浮中～' : main.actionText);

  const mainVisualHtml = isDraggingHost
    ? '<div class="desktop-rig">' +
        '<img class="desktop-rig-tail" src="' + escHtml(resolveSrc('rig-tail.webp')) + '" />' +
        '<img class="desktop-rig-legl" src="' + escHtml(resolveSrc('rig-leg-l.webp')) + '" />' +
        '<img class="desktop-rig-legr" src="' + escHtml(resolveSrc('rig-leg-r.webp')) + '" />' +
        '<img class="desktop-rig-body" src="' + escHtml(resolveSrc(rigSquint ? 'rig-body-squint.webp' : 'rig-body.webp')) + '" />' +
      '</div>'
    : renderMainGeminiImg(main.status, headpat, resolveSrc, isPeeking, subs.length > 0, overrideSprite);

  const chibisHtml = subs.length
    ? '<div class="chibis">' + subs.map((s, i) =>
        '<div class="chibi">' +
          '<div class="chibi-bubble">' + escHtml((i === 0 && activeAmbient?.subagentLine) ? activeAmbient.subagentLine : s.actionText) + '</div>' +
          '<div class="chibi-svg">' + renderChibiImg(s.status, i, resolveSrc) + '</div>' +
          '<div class="chibi-tag">' + escHtml(s.role) + '</div>' +
        '</div>'
      ).join('') + '</div>'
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

  const cleanBubbleMsg = String(bubbleMsg || '').replace(/\s*✦+/g, '').trim();
  const bubbleHtml = (collapsedBubble && !isApproval && !isDraggingHost && !hasDesktopTemp && !activeAmbient)
    ? ''
    : '<div class="bubble' + (isApproval ? ' approval-warn' : '') + '" id="dragHandle">' +
        '<div class="bhead"><span class="pill"><span class="pill-dot"></span>' + escHtml(label) + '</span>' +
        (isApproval ? '<span class="subcount">点击拉起窗口</span>' : subs.length ? '<span class="subcount">子代理×' + subs.length + '</span>' : '<span class="subcount">点击聊天</span>') +
        '</div>' +
        '<div class="btext" id="bubbleClick">' + escHtml(cleanBubbleMsg) + '</div>' +
        chipsHtml +
        (main.praiseLine && !activeAmbient ? '<div class="bpraise">' + escHtml(String(main.praiseLine).replace(/\s*✦+/g, '').trim()) + '</div>' : '') +
      '</div>';

  const visibleConfs = pendingList.slice(0, 4);
  const overflowCount = Math.max(0, pendingList.length - visibleConfs.length);
  const stackHtml = pendingList.length
    ? '<div class="approval-stack" id="approvalStack">' +
        visibleConfs.map((c) => {
          const kindCls = c.kind === 'plan_review' ? 'plan' : c.kind === 'turn_done' ? 'done' : '';
          const kindTxt = c.kind === 'plan_review' ? '📋 等拍板' : c.kind === 'turn_done' ? '✦ 已完成' : '⚠ 待审批';
          const actHtml = c.kind === 'approval' && c.canQuickAction
            ? '<div class="conf-actions">' +
                '<button class="conf-act allow" data-conf-act="allow" data-conf-id="' + escHtml(c.id) + '">允许</button>' +
                '<button class="conf-act reject" data-conf-act="reject" data-conf-id="' + escHtml(c.id) + '">拒绝</button>' +
              '</div>'
            : '';
          return '<div class="conf-card" data-conf-id="' + escHtml(c.id) + '" data-conf-wt="' + escHtml(c.windowTitle || '') + '" data-conf-pn="' + escHtml(c.projectName || '') + '" style="border-left-color:' + escHtml(c.projectColor || '#38bdf8') + '">' +
            '<div class="conf-head">' +
              '<span class="conf-proj">' + escHtml((c.projectName || 'Antigravity') + ' · ' + (c.sessionTitle || '')) + '</span>' +
              '<span class="conf-right">' +
                '<span class="conf-kind ' + kindCls + '">' + kindTxt + '</span>' +
                '<span class="conf-time">' + (c.elapsedSec || 0) + 's</span>' +
                '<button class="conf-dismiss" title="忽略" data-conf-dis="' + escHtml(c.id) + '">×</button>' +
              '</span>' +
            '</div>' +
            '<div class="conf-sum">' + escHtml(c.summary || '') + '</div>' +
            actHtml +
          '</div>';
        }).join('') +
        (overflowCount > 0
          ? '<div class="conf-overflow"><span>+' + overflowCount + ' 条待确认</span><button class="conf-dismiss" id="btnDismissAllConf" title="忽略全部">忽略全部</button></div>'
          : '') +
      '</div>'
    : '';

  stageEl.innerHTML =
    '<div class="toolbar">' +
      '<button class="tbtn" id="btnToggleChat" title="展开/收起对话 (Alt+C)">💬</button>' +
      '<button class="tbtn" id="btnHide" title="隐藏桌面桌宠">✕</button>' +
    '</div>' +
    stackHtml +
    (chatOpen ? chatPanelHtml : bubbleHtml) +
    '<div class="pets-row">' +
      '<div class="main-wrap" id="petBody">' + mainVisualHtml + '</div>' +
      chibisHtml +
    '</div>';

  const dragEl = document.getElementById('dragHandle');
  const petBody = document.getElementById('petBody');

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
        postHost({ type: 'drag' });
      }
    };
    const onPetUp = (e) => {
      window.removeEventListener('mousemove', onPetMove);
      window.removeEventListener('mouseup', onPetUp);
      if (petDragStarted) {
        postHost({ type: 'dragEnd' });
      } else if (petDownPt && Math.hypot(e.clientX - petDownPt.x, e.clientY - petDownPt.y) < 5) {
        if (lastState?.chatOnline && lastState?.settings?.ambientAiEnabled !== false) {
          sound.unlock();
          sound.play('CHIME');
          desktopTempSprite = 'thinking.webp';
          desktopTempText = '嗯？主人找我呀…';
          desktopTempUntil = Date.now() + 6500;
          render(lastState, true);
          apiFetch('/ambient/poke', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ kind: 'poke' }),
          }).catch(() => {});
        }
      }
      petDownPt = null;
      petDragStarted = false;
    };
    petBody.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      petDownPt = { x: e.clientX, y: e.clientY };
      petDragStarted = false;
      window.addEventListener('mousemove', onPetMove);
      window.addEventListener('mouseup', onPetUp);
    });
    petBody.addEventListener('dblclick', () => {
      sound.play('PURR');
      headpatUntil = Date.now() + 2600;
      render(lastState, true);
      setTimeout(() => render(lastState, true), 2650);
      apiFetch('/headpat', { method: 'POST' }).then((r) => r.json()).then((s) => render(s)).catch(() => {});
    });
    petBody.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      collapsedBubble = !collapsedBubble;
      render(lastState, true);
    });
  }
  window.addEventListener('mouseup', () => { if (isDraggingHost) postHost({ type: 'dragEnd' }); }, { once: true });

  document.getElementById('btnToggleChat')?.addEventListener('click', () => setChatOpen(!chatOpen));
  document.getElementById('btnHide')?.addEventListener('click', () => sendSettings({ displayMode: 'in_app' }));

  const stackEl = document.getElementById('approvalStack');
  if (stackEl) {
    stackEl.querySelectorAll('[data-conf-dis]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-conf-dis');
        if (cid) apiFetch('/confirmations/' + encodeURIComponent(cid) + '/dismiss', { method: 'POST' }).then((r) => r.json()).then((s) => render(s, true)).catch(() => {});
      });
    });
    stackEl.querySelectorAll('[data-conf-act]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-conf-id');
        const dec = btn.getAttribute('data-conf-act');
        if (cid && dec) {
          btn.disabled = true;
          apiFetch('/confirmations/' + encodeURIComponent(cid) + '/action', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ decision: dec }),
          }).catch(() => {});
        }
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
    document.getElementById('btnDismissAllConf')?.addEventListener('click', (e) => {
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
    document.getElementById('btnChatClose')?.addEventListener('click', () => setChatOpen(false, false));
    document.getElementById('btnChatNew')?.addEventListener('click', () => createNewSession());
    const sel = document.getElementById('chatSessSel');
    if (sel) sel.addEventListener('change', (e) => loadSession(e.target.value));
    const inp = document.getElementById('chatInput');
    if (inp) inp.addEventListener('input', (e) => { chatDraftText = e.target.value; });
    const form = document.getElementById('chatForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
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
