import { applySkinTokens } from '../skin-tokens.js';
import { stripSparkle } from '../shared/status-model.js';

const PIN_STORAGE_KEY = 'gp_chat_pinned_v1';

const SEND_ICON_SVG =
  '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
  '<path d="M8 13V3.5M8 3.5L3.8 7.7M8 3.5L12.2 7.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
  '</svg>';

const PIN_ICON_SVG =
  '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
  '<path d="M6 2.5h4l-.6 4 2.1 2.2v1H4.5v-1l2.1-2.2L6 2.5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>' +
  '<path d="M8 9.7v4" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>' +
  '</svg>';

const RESET_ICON_SVG =
  '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
  '<path d="M8 3.2v9.6M3.2 8h9.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
  '</svg>';

const CLOSE_ICON_SVG =
  '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
  '<path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
  '</svg>';

const FAB_ICON_SVG =
  '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
  '<path d="M3 4.5C3 3.67 3.67 3 4.5 3h7c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5H7.2L4.2 13.4c-.3.24-.75.02-.75-.36V11H4.5C3.67 11 3 10.33 3 9.5v-5Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>' +
  '<circle cx="6.2" cy="7" r="0.7" fill="currentColor"/>' +
  '<circle cx="8" cy="7" r="0.7" fill="currentColor"/>' +
  '<circle cx="9.8" cy="7" r="0.7" fill="currentColor"/>' +
  '</svg>';

export const SLASH_COMMANDS = [
  { cmd: '/pat', label: '摸摸头', desc: '顺毛充能' },
  { cmd: '/loaf', label: '趴下', desc: '托腮歇会儿' },
  { cmd: '/sleep', label: '打盹', desc: '缩团小睡' },
  { cmd: '/wake', label: '醒醒', desc: '瞬间清醒' },
  { cmd: '/drink', label: '喝水', desc: '补水续命' },
  { cmd: '/stretch', label: '伸懒腰', desc: '活动肩颈' },
  { cmd: '/float', label: '漂浮', desc: '反重力巡逻' },
  { cmd: '/vision', label: '看屏', desc: '瞅瞅当前屏幕' },
];

const BASE_CHIPS = [
  { label: '摸头', text: '/pat', kind: 'cmd' },
  { label: '趴下', text: '/loaf', kind: 'cmd' },
  { label: '打盹', text: '/sleep', kind: 'cmd' },
  { label: '看屏', text: '/vision', kind: 'cmd' },
];

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function filterSlashCommands(rawInput) {
  const s = String(rawInput || '').trim();
  if (!s.startsWith('/') || /\s/.test(s)) return [];
  const q = s.toLowerCase();
  if (q === '/') return SLASH_COMMANDS.slice();
  const qNoSlash = q.slice(1);
  return SLASH_COMMANDS.filter((item) => (
    item.cmd.toLowerCase().startsWith(q) ||
    item.label.toLowerCase().includes(qNoSlash) ||
    item.desc.toLowerCase().includes(qNoSlash)
  ));
}

export function buildQuickChips(state) {
  const mainStatus = String(state?.main?.status || '');
  const loopActive = state?.sentinel?.loop?.state === 'ALERT' || Boolean(state?.sentinel?.loopGuard?.active);
  const meterPct = Number(state?.meter?.pct || 0);
  const ctxBand = String(state?.sentinel?.context?.state || state?.sentinel?.contextSense?.band || '');

  let ctxChip = null;
  if (mainStatus === 'error' || loopActive) {
    ctxChip = { label: '瞅瞅报错', text: '帮我瞅瞅刚才的报错原因', kind: 'ctx' };
  } else if (meterPct >= 75 || ctxBand === 'HEAVY' || ctxBand === 'FATIGUED') {
    ctxChip = { label: '上下文偏重', text: '当前上下文快满了，帮我总结下重点吧', kind: 'ctx' };
  } else if (mainStatus === 'celebrating' || mainStatus === 'praising') {
    ctxChip = { label: '夸夸我', text: '刚搞定一波活，快夸夸我', kind: 'ctx' };
  } else if (mainStatus === 'waiting_approval') {
    ctxChip = { label: '看下待审批', text: '现在卡在待确认了，帮我看看要注意啥', kind: 'ctx' };
  }

  if (ctxChip) {
    return [ctxChip, ...BASE_CHIPS.slice(0, 3)];
  }
  return BASE_CHIPS.slice();
}

export function resolveChatPlaceholder(state) {
  if (state?.chatOnline === false) {
    return '聊聊天或输入 / 触发动作';
  }
  return 'Alt+G 随时聊 · 输入 / 选动作';
}

function loadPinnedPref() {
  try {
    return globalThis.localStorage?.getItem?.(PIN_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function savePinnedPref(val) {
  try {
    globalThis.localStorage?.setItem?.(PIN_STORAGE_KEY, val ? '1' : '0');
  } catch {}
}

export function createChatPopover({
  getState,
  sendCmd,
  isAlive = () => true,
  ignoreOutsideEls = [],
  onOpenChange,
  onBeforeSend,
  onMoodState,
  onSound,
  onRender,
  applyAccent = applySkinTokens,
} = {}) {
  let open = false;
  let pinned = loadPinnedPref();
  let waiting = false;
  let historyRequested = false;
  let sessionId = '';
  let reqId = '';
  let streamBuf = '';
  let messages = [];
  let slashMatches = [];
  let slashIndex = 0;
  let lastChipsSig = '';

  const el = document.createElement('div');
  el.className = 'gp-chat-pop';
  el.style.display = 'none';
  el.innerHTML =
    '<div class="gp-chat-head">' +
      '<span class="gp-chat-title">' +
        '<span class="gp-chat-dot"></span>' +
        '<span class="gp-chat-name">Gemini 娘</span>' +
        '<span class="gp-chat-aff"></span>' +
      '</span>' +
      '<div class="gp-chat-actions">' +
        '<button type="button" class="gp-chat-icon-btn gp-chat-pin" title="钉住对话窗" aria-label="钉住对话窗" aria-pressed="false">' + PIN_ICON_SVG + '</button>' +
        '<button type="button" class="gp-chat-icon-btn gp-chat-clear" title="开启新对话" aria-label="开启新对话" style="display:none">' + RESET_ICON_SVG + '</button>' +
        '<button type="button" class="gp-chat-icon-btn gp-chat-close" title="收起 (Esc)" aria-label="收起">' + CLOSE_ICON_SVG + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="gp-chat-thread" style="display:none"></div>' +
    '<div class="gp-chat-chips"></div>' +
    '<div class="gp-chat-input-wrap">' +
      '<div class="gp-slash-menu" style="display:none"></div>' +
      '<form class="gp-chat-form">' +
        '<input class="gp-chat-input" type="text" placeholder="' + escHtml(resolveChatPlaceholder(getState?.())) + '" />' +
        '<button class="gp-chat-send" type="submit" title="发送" aria-label="发送">' + SEND_ICON_SVG + '</button>' +
      '</form>' +
    '</div>';

  const fabEl = document.createElement('button');
  fabEl.type = 'button';
  fabEl.className = 'gp-chat-fab';
  fabEl.title = '随手聊 (Alt+G)';
  fabEl.setAttribute('aria-label', '随手聊 (Alt+G)');
  fabEl.innerHTML = FAB_ICON_SVG + '<span class="gp-chat-fab-label">随手聊</span>';

  const nameEl = el.querySelector('.gp-chat-name');
  const affEl = el.querySelector('.gp-chat-aff');
  const pinEl = el.querySelector('.gp-chat-pin');
  const clearEl = el.querySelector('.gp-chat-clear');
  const closeEl = el.querySelector('.gp-chat-close');
  const threadEl = el.querySelector('.gp-chat-thread');
  const chipsEl = el.querySelector('.gp-chat-chips');
  const slashMenuEl = el.querySelector('.gp-slash-menu');
  const formEl = el.querySelector('.gp-chat-form');
  const inputEl = el.querySelector('.gp-chat-input');
  const sendEl = el.querySelector('.gp-chat-send');

  function syncPinUi() {
    if (!pinEl) return;
    pinEl.classList?.toggle?.('is-pinned', pinned);
    pinEl.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    pinEl.title = pinned ? '取消钉住' : '钉住对话窗';
  }
  syncPinUi();

  function syncAccent(skinId) {
    const sk = skinId || getState?.()?.settings?.skin || 'default';
    return applyAccent(el, sk, false);
  }

  function syncSendReady() {
    if (!sendEl) return;
    const ready = Boolean(String(inputEl?.value || '').trim()) && !waiting;
    sendEl.disabled = waiting;
    sendEl.classList?.toggle?.('is-ready', ready);
  }

  function renderHeader(state = getState?.()) {
    const aff = state?.affinity?.label || '';
    const preset = (state?.tonePresets || []).find((p) => p.id === (state?.settings?.tonePreset || 'catgirl'));
    if (nameEl) nameEl.textContent = preset?.label || 'Gemini 娘';
    if (affEl) affEl.textContent = aff;
    if (inputEl) inputEl.placeholder = resolveChatPlaceholder(state);
  }

  function renderThread() {
    if (!threadEl) return;
    const hasMsgs = messages.length > 0;
    threadEl.style.display = hasMsgs ? '' : 'none';
    if (clearEl) clearEl.style.display = hasMsgs ? '' : 'none';
    if (chipsEl) chipsEl.style.display = hasMsgs ? 'none' : '';
    if (!hasMsgs) {
      threadEl.innerHTML = '';
      return;
    }
    threadEl.innerHTML = messages.map((m) => {
      if (m.role === 'user') {
        return '<div class="gp-chat-msg is-user">' + escHtml(m.text) + '</div>';
      }
      if (m.role === 'seed') {
        return '<div class="gp-chat-msg is-seed">' + escHtml(m.text) + '</div>';
      }
      const attr = m.streaming ? ' data-gp-stream="1"' : '';
      return '<div class="gp-chat-msg is-model"' + attr + '>' + escHtml(m.text) + '</div>';
    }).join('');
    threadEl.scrollTop = threadEl.scrollHeight || 0;
  }

  function renderChips(state = getState?.(), force = false) {
    if (!chipsEl) return;
    const chips = buildQuickChips(state);
    const sig = chips.map((c) => c.kind + ':' + c.label + ':' + c.text).join('|');
    if (!force && sig === lastChipsSig && chipsEl.innerHTML) return;
    lastChipsSig = sig;
    chipsEl.innerHTML = chips.map((ch) => (
      '<button type="button" class="gp-chat-chip' + (ch.kind === 'ctx' ? ' is-ctx' : '') + '"' +
      ' data-gp-chip-text="' + escHtml(ch.text) + '" title="' + escHtml(ch.text) + '">' +
      escHtml(ch.label) +
      '</button>'
    )).join('');
    const btns = chipsEl.querySelectorAll('.gp-chat-chip') || [];
    for (const btn of btns) {
      btn.addEventListener('mousedown', (e) => { e?.stopPropagation?.(); });
      btn.addEventListener('click', (e) => {
        e?.stopPropagation?.();
        const text = btn.getAttribute('data-gp-chip-text') || '';
        if (text) sendMessage(text);
      });
    }
  }

  function hideSlashMenu() {
    slashMatches = [];
    slashIndex = 0;
    if (slashMenuEl) {
      slashMenuEl.style.display = 'none';
      slashMenuEl.innerHTML = '';
    }
  }

  function renderSlashMenu() {
    if (!slashMenuEl) return;
    if (!slashMatches.length) {
      slashMenuEl.style.display = 'none';
      slashMenuEl.innerHTML = '';
      return;
    }
    slashMenuEl.style.display = '';
    slashMenuEl.innerHTML = slashMatches.map((item, idx) => (
      '<button type="button" class="gp-slash-item' + (idx === slashIndex ? ' is-active' : '') + '"' +
      ' data-gp-slash-cmd="' + escHtml(item.cmd) + '">' +
      '<span class="gp-slash-cmd">' + escHtml(item.cmd) + '</span>' +
      '<span class="gp-slash-desc">' + escHtml(item.label + ' · ' + item.desc) + '</span>' +
      '</button>'
    )).join('');
    const items = slashMenuEl.querySelectorAll('.gp-slash-item') || [];
    for (const btn of items) {
      btn.addEventListener('mousedown', (e) => { e?.preventDefault?.(); e?.stopPropagation?.(); });
      btn.addEventListener('click', (e) => {
        e?.stopPropagation?.();
        const cmd = btn.getAttribute('data-gp-slash-cmd') || '';
        if (cmd) sendMessage(cmd);
      });
    }
  }

  function syncFab(state = getState?.()) {
    const cfg = state?.settings || {};
    const desktopOnly = cfg.displayMode === 'desktop';
    fabEl.classList?.toggle?.('is-always', Boolean(cfg.quickChatPill));
    fabEl.style.display = (!open && !desktopOnly) ? '' : 'none';
  }

  function syncContext(state = getState?.()) {
    renderHeader(state);
    renderChips(state, false);
    syncFab(state);
    syncAccent(state?.settings?.skin || 'default');
  }

  function openPopover({ seedLine = '' } = {}) {
    open = true;
    el.style.display = '';
    const state = getState?.();
    syncContext(state);
    const cleanSeed = stripSparkle(String(seedLine || '').trim());
    if (cleanSeed) {
      const last = messages[messages.length - 1];
      if (!last || last.text !== cleanSeed) {
        messages.push({ role: 'seed', text: cleanSeed });
        if (messages.length > 10) messages = messages.slice(-10);
      }
    }
    renderThread();
    syncSendReady();
    if (!historyRequested) {
      historyRequested = true;
      sendCmd?.({ type: 'chatHistory', sessionId: sessionId || undefined });
    }
    onOpenChange?.(true);
    setTimeout(() => { try { inputEl?.focus?.(); } catch {} }, 20);
  }

  function closePopover() {
    if (!open) return;
    open = false;
    el.style.display = 'none';
    hideSlashMenu();
    syncFab(getState?.());
    onOpenChange?.(false);
  }

  function togglePopover(opts) {
    if (open) closePopover();
    else openPopover(opts);
  }

  function sendMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text || waiting) return false;
    onBeforeSend?.();
    waiting = true;
    streamBuf = '';
    messages.push({ role: 'user', text });
    messages.push({ role: 'model', text: '…', streaming: true });
    if (messages.length > 10) messages = messages.slice(-10);
    if (inputEl) inputEl.value = '';
    hideSlashMenu();
    renderThread();
    syncSendReady();
    onRender?.(true);
    sendCmd?.({ type: 'chatSend', sessionId: sessionId || undefined, message: text });
    return true;
  }

  function handleEvent(ev) {
    if (!ev || typeof ev !== 'object') return false;
    if (ev.type === 'chatHistory') {
      if (ev.sessionId) sessionId = ev.sessionId;
      if (ev.reset) {
        messages = [];
        waiting = false;
        streamBuf = '';
        renderThread();
        renderChips(getState?.(), true);
        syncSendReady();
        return true;
      }
      if (!waiting) {
        const incoming = Array.isArray(ev.messages)
          ? ev.messages.slice(-6).map((m) => ({
              role: m.role === 'user' ? 'user' : 'model',
              text: String(m.text || ''),
              mood: m.mood || '',
            }))
          : [];
        const seeds = messages.filter((m) => m.role === 'seed');
        const merged = incoming.slice();
        for (const sd of seeds) {
          if (!merged.some((m) => m.text === sd.text)) merged.push(sd);
        }
        messages = merged.slice(-8);
        renderThread();
        syncSendReady();
      }
      return true;
    }

    if (ev.type === 'start') {
      if (!sessionId && ev.sessionId) sessionId = ev.sessionId;
      if (ev.requestId) reqId = ev.requestId;
      return true;
    }

    if (ev.type !== 'mood' && ev.type !== 'delta' && ev.type !== 'done' && ev.type !== 'error') {
      return false;
    }
    if (ev.sessionId && sessionId && ev.sessionId !== sessionId) return true;
    if (ev.requestId && reqId && ev.requestId !== reqId) return true;

    if (ev.type === 'mood' && ev.mood) {
      onMoodState?.(ev.mood, streamBuf || '…', 6500);
      onSound?.(ev.mood === 'redhot' || ev.mood === 'puffed' ? 'ANGRY' : 'CHIME');
      return true;
    }
    if (ev.type === 'delta' && ev.text) {
      streamBuf += ev.text;
      const last = messages[messages.length - 1];
      if (last && last.role === 'model') last.text = streamBuf;
      const streamNode = threadEl?.querySelector?.('[data-gp-stream="1"]');
      if (streamNode) {
        streamNode.textContent = streamBuf;
        if (threadEl) threadEl.scrollTop = threadEl.scrollHeight || 0;
      } else {
        renderThread();
      }
      return true;
    }
    if (ev.type === 'done') {
      waiting = false;
      const finalTxt = String(ev.text || streamBuf || '').trim();
      const last = messages[messages.length - 1];
      if (last && last.role === 'model') {
        last.text = finalTxt || last.text;
        last.streaming = false;
      } else if (finalTxt) {
        messages.push({ role: 'model', text: finalTxt });
      }
      renderThread();
      syncSendReady();
      if (ev.mood && finalTxt) onMoodState?.(ev.mood, finalTxt, 5600);
      else onRender?.(true);
      onSound?.('SPARKLE');
      return true;
    }
    if (ev.type === 'error') {
      waiting = false;
      const errTxt = '刚刚走神了一下，再说一遍好不好喵~';
      const last = messages[messages.length - 1];
      if (last && last.role === 'model') {
        last.text = errTxt;
        last.streaming = false;
      } else {
        messages.push({ role: 'model', text: errTxt });
      }
      renderThread();
      syncSendReady();
      onMoodState?.('', '', 0);
      return true;
    }
    return false;
  }

  for (const evName of ['mousedown', 'click', 'dblclick', 'contextmenu']) {
    el.addEventListener(evName, (e) => { e?.stopPropagation?.(); });
  }
  fabEl.addEventListener('mousedown', (e) => { e?.stopPropagation?.(); });
  fabEl.addEventListener('click', (e) => {
    e?.stopPropagation?.();
    togglePopover();
  });
  pinEl?.addEventListener('click', (e) => {
    e?.stopPropagation?.();
    pinned = !pinned;
    savePinnedPref(pinned);
    syncPinUi();
  });
  clearEl?.addEventListener('click', (e) => {
    e?.stopPropagation?.();
    sendCmd?.({ type: 'chatReset', sessionId: sessionId || undefined });
  });
  closeEl?.addEventListener('click', (e) => {
    e?.stopPropagation?.();
    closePopover();
  });
  inputEl?.addEventListener('input', () => {
    syncSendReady();
    slashMatches = filterSlashCommands(inputEl.value);
    slashIndex = 0;
    renderSlashMenu();
  });
  el.addEventListener('keydown', (e) => {
    if (!e) return;
    if (slashMatches.length && !e.isComposing) {
      if (e.key === 'ArrowDown') {
        e.preventDefault?.();
        e.stopPropagation?.();
        slashIndex = (slashIndex + 1) % slashMatches.length;
        renderSlashMenu();
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault?.();
        e.stopPropagation?.();
        slashIndex = (slashIndex - 1 + slashMatches.length) % slashMatches.length;
        renderSlashMenu();
        return;
      }
      if (e.key === 'Tab' || e.key === 'Enter') {
        e.preventDefault?.();
        e.stopPropagation?.();
        const picked = slashMatches[slashIndex];
        if (picked) sendMessage(picked.cmd);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault?.();
        e.stopPropagation?.();
        hideSlashMenu();
        return;
      }
    }
    if (e.key === 'Escape' && !e.isComposing && open) {
      e.preventDefault?.();
      e.stopPropagation?.();
      closePopover();
    }
  });
  formEl?.addEventListener('submit', (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    sendMessage(inputEl?.value || '');
  });

  const onWindowKeyDown = (e) => {
    if (!isAlive() || !e) return;
    if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      const k = String(e.key || '').toLowerCase();
      if (e.code === 'KeyG' || k === 'g') {
        e.preventDefault?.();
        togglePopover();
      }
    }
  };
  const onDocMouseDown = (e) => {
    if (!isAlive() || !open || pinned || !e) return;
    const t = e.target;
    if (t && (el.contains?.(t) || fabEl.contains?.(t))) return;
    for (const ignoreEl of ignoreOutsideEls) {
      if (ignoreEl && t && ignoreEl.contains?.(t)) return;
    }
    closePopover();
  };
  globalThis.window?.addEventListener?.('keydown', onWindowKeyDown);
  globalThis.document?.addEventListener?.('mousedown', onDocMouseDown);

  renderChips(getState?.(), true);
  syncFab(getState?.());

  return {
    el,
    fabEl,
    isOpen: () => open,
    isPinned: () => pinned,
    isWaiting: () => waiting,
    getSessionId: () => sessionId,
    getMessages: () => messages.slice(),
    open: openPopover,
    close: closePopover,
    toggle: togglePopover,
    sendMessage,
    syncAccent,
    syncContext,
    handleEvent,
    destroy() {
      try { globalThis.window?.removeEventListener?.('keydown', onWindowKeyDown); } catch {}
      try { globalThis.document?.removeEventListener?.('mousedown', onDocMouseDown); } catch {}
    },
  };
}
