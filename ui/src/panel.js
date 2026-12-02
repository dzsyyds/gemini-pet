import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';
import {
  AVATAR_CSS,
  STATUS_LABELS,
  escHtml,
  renderMainGeminiImg,
  renderChibiImg,
} from './avatar.js';

const styleEl = document.createElement('style');
styleEl.textContent = `
${AVATAR_CSS}
* { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  min-height: 100%;
  background: var(--color-background-primary, #120f24);
  color: var(--color-text-primary, #f5f3ff);
  font-family: var(--font-sans, "Segoe UI", "Microsoft YaHei", system-ui, sans-serif);
}
.wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  max-width: 560px;
  margin: 0 auto;
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 10px;
  border-radius: 12px;
  background: var(--color-background-secondary, rgba(46, 29, 89, 0.45));
  border: 1px solid var(--color-border-primary, rgba(167, 139, 250, 0.28));
}
.brand { display: flex; align-items: center; gap: 6px; font-weight: 700; font-size: 13px; }
.mode-group {
  display: inline-flex;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
}
.mode-btn {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  padding: 5px 9px;
  cursor: pointer;
  opacity: 0.78;
}
.mode-btn:hover { opacity: 1; background: rgba(255, 255, 255, 0.08); }
.mode-btn.active {
  background: rgba(143, 162, 255, 0.22);
  color: #EEF0F8;
  opacity: 1;
  font-weight: 600;
}
.stage {
  position: relative;
  border-radius: 16px;
  padding: 12px;
  background: rgba(20, 22, 34, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.10);
  overflow: hidden;
}
.bubble {
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--color-background-primary, rgba(24, 18, 48, 0.94));
  border: 1.5px solid rgba(56, 189, 248, 0.55);
  margin-bottom: 8px;
}
.bubble-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.18);
  color: #38bdf8;
}
.badge.celebrating { background: rgba(245, 158, 11, 0.22); color: #fbbf24; }
.badge.error { background: rgba(244, 63, 94, 0.2); color: #fb7185; }
.badge.sleeping { background: rgba(139, 92, 246, 0.22); color: #c4b5fd; }
.action-text { font-size: 13.5px; font-weight: 600; line-height: 1.45; }
.praise-text { margin-top: 5px; font-size: 11.5px; color: #fbbf24; line-height: 1.4; }
.avatar-stage {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 10px;
  min-height: 195px;
  flex-wrap: wrap;
}
.main-pet { width: 175px; height: 200px; cursor: pointer; user-select: none; flex-shrink: 0; }
.chibi-group { display: flex; align-items: flex-end; gap: 8px; flex-wrap: wrap; justify-content: center; }
.chibi-unit { display: flex; flex-direction: column; align-items: center; width: 102px; }
.chibi-bubble {
  font-size: 10.5px;
  line-height: 1.3;
  padding: 4px 7px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.9);
  color: #e0f2fe;
  border: 1px solid rgba(56, 189, 248, 0.45);
  text-align: center;
  max-width: 112px;
  word-break: break-word;
  margin-bottom: 3px;
}
.chibi-svg { width: 82px; height: 92px; }
.chibi-role { font-size: 10px; font-weight: 600; opacity: 0.92; max-width: 96px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.stats-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 11px;
  padding: 6px 10px;
  border-radius: 10px;
  background: var(--color-background-secondary, rgba(30, 22, 61, 0.45));
  border: 1px solid rgba(167, 139, 250, 0.2);
}
.stat-pill { opacity: 0.88; }
.sub-list { display: flex; flex-direction: column; gap: 6px; }
.sub-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--color-background-secondary, rgba(30, 22, 61, 0.55));
  border: 1px solid rgba(167, 139, 250, 0.22);
  font-size: 12px;
}
.sub-card-left { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.sub-card-title { font-weight: 700; display: flex; align-items: center; gap: 6px; }
.sub-card-desc { opacity: 0.85; font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.controls { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-size: 11.5px; }
.btn {
  border: 1px solid rgba(167, 139, 250, 0.35);
  background: rgba(124, 58, 237, 0.16);
  color: inherit;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 11.5px;
  cursor: pointer;
}
.btn:hover { background: rgba(124, 58, 237, 0.3); }
.btn.on { background: rgba(245, 158, 11, 0.22); border-color: #fbbf24; color: #fbbf24; }
.desktop-hint { font-size: 11px; opacity: 0.8; padding: 6px 10px; border-radius: 8px; background: rgba(56, 189, 248, 0.1); }
.quick-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.quick-input {
  flex: 1;
  min-width: 140px;
  padding: 6px 9px;
  border-radius: 8px;
  border: 1px solid rgba(167, 139, 250, 0.35);
  background: var(--color-background-secondary, rgba(20, 14, 44, 0.7));
  color: inherit;
  font-size: 12px;
  outline: none;
}
`;
document.head.appendChild(styleEl);

const root = document.getElementById('app');
const SPRITES = window.__GEMINI_SPRITES__ || {};
const resolveSrc = (file) => SPRITES[file] || '';

let latestState = null;
let lastRenderKey = '';
let headpatUntil = 0;
let canMessage = false;
let lastUiError = '';

const app = new App({ name: 'Gemini 娘桌宠', version: '1.0.0' }, {});

root.innerHTML = `<div class="wrap"><div class="desktop-hint">正在连接 Gemini 娘状态中心…</div></div>`;

// Subtle parallax tilt toward cursor
document.addEventListener('mousemove', (e) => {
  const pet = document.getElementById('petTap');
  if (!pet) return;
  const img = pet.querySelector('.pet-sprite');
  if (!img) return;
  const r = pet.getBoundingClientRect();
  const dx = (e.clientX - (r.left + r.width / 2)) / 240;
  const dy = (e.clientY - (r.top + r.height / 2)) / 240;
  const tx = Math.max(-4, Math.min(4, dx * 4));
  const ty = Math.max(-3, Math.min(3, dy * 3));
  const rot = Math.max(-2.5, Math.min(2.5, dx * 2.5));
  img.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`;
});

document.addEventListener('mouseleave', () => {
  const img = document.querySelector('#petTap .pet-sprite');
  if (img) img.style.transform = '';
});

function stateKey(state, headpat) {
  return JSON.stringify({
    h: headpat,
    s: state.settings,
    st: state.stats,
    m: state.main,
    sub: state.subagents,
    ch: state.compactHistory,
    cm: canMessage,
  });
}

function render(state, force = false) {
  if (!state) return;
  latestState = state;
  const headpat = Date.now() < headpatUntil;
  const key = stateKey(state, headpat);
  if (!force && key === lastRenderKey) return;
  lastRenderKey = key;

  const existingInput = document.getElementById('quickMsgInput');
  const savedInputVal = existingInput ? existingInput.value : '';
  const hadFocus = existingInput && document.activeElement === existingInput;

  const main = state.main || {};
  const subs = state.subagents || [];
  const cfg = state.settings || { displayMode: 'both', praiseMode: true, desktopRunning: false };
  const st = state.stats || { turnsDone: 0, subagentsSpawned: 0, toolCalls: 0, headpats: 0 };
  const statusLabel = STATUS_LABELS[main.status] || main.status || '待机';

  const modeButtons = [
    { id: 'in_app', label: '仅内置' },
    { id: 'desktop', label: '仅桌面' },
    { id: 'both', label: '双开' },
  ]
    .map((m) => `<button class="mode-btn ${cfg.displayMode === m.id ? 'active' : ''}" data-mode="${m.id}">${m.label}</button>`)
    .join('');

  const chibisHtml = subs.length
    ? `<div class="chibi-group">${subs
        .map(
          (s, i) => `
          <div class="chibi-unit">
            <div class="chibi-bubble">${escHtml(s.actionText)}</div>
            <div class="chibi-svg">${renderChibiImg(s.status, i, resolveSrc)}</div>
            <div class="chibi-role" title="${escHtml(s.role)}">${escHtml(s.role)}</div>
          </div>`
        )
        .join('')}</div>`
    : '';

  const subsCardsHtml = subs.length
    ? `<div class="sub-list">${subs
        .map(
          (s) => `
          <div class="sub-card">
            <div class="sub-card-left">
              <div class="sub-card-title">
                <span>🐾 ${escHtml(s.role)}</span>
                <span class="badge ${s.status === 'celebrating' || s.status === 'praised' ? 'celebrating' : ''}">${escHtml(STATUS_LABELS[s.status] || s.status)}</span>
              </div>
              <div class="sub-card-desc">${escHtml(s.actionText)}</div>
            </div>
            <span style="font-size:11px;opacity:.75">${s.active ? '● 运行中' : '✓ 已完成'}</span>
          </div>`
        )
        .join('')}</div>`
    : `<div class="desktop-hint">当前没有活跃子代理。一旦派发子代理，身边就会冒出 Q 版 Gemini 小分身并汇报进度喵~</div>`;

  const quickBarHtml = canMessage
    ? `<div class="quick-row">
        <input class="quick-input" id="quickMsgInput" placeholder="直接给当前 Gemini 对话发快捷指令…" value="${escHtml(savedInputVal)}" />
        <button class="btn" id="quickSendBtn">发送</button>
        <button class="btn" data-quick="总结一下目前主代理和子代理的进度">汇报进度</button>
      </div>`
    : '';

  const compactHist = Array.isArray(state.compactHistory) ? state.compactHistory : [];
  const compactHtml = `<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(20,22,34,0.78);border:1px solid rgba(255,255,255,0.10)">
    <div style="font-size:11.5px;font-weight:600;color:#EEF0F8;margin-bottom:6px">最近自动压缩记录</div>
    ${compactHist.length
      ? compactHist.map((item) => {
          const dt = new Date(item.ts || Date.now());
          const tm = String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0') + ':' + String(dt.getSeconds()).padStart(2, '0');
          return `<div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;line-height:1.5;color:rgba(226,232,248,0.82)">
            <span>${escHtml(item.summary || '上下文已自动压缩瘦身')}</span>
            <span style="opacity:.58;flex-shrink:0">${tm}</span>
          </div>`;
        }).join('')
      : `<div style="font-size:11px;color:rgba(226,232,248,0.52)">暂无自动压缩记录（启用 Antimetro 后自动留痕）</div>`}
  </div>`;

  root.innerHTML = `
    <div class="wrap">
      <div class="topbar">
        <div class="brand">✦ Gemini 娘状态监视器</div>
        <div class="mode-group">${modeButtons}</div>
      </div>

      ${
        cfg.displayMode === 'desktop'
          ? `<div class="desktop-hint">当前已切到「仅桌面桌宠」模式：画面精简为控制台，可随时切回「仅内置」或「双开」。</div>`
          : `<div class="stage">
              <div class="bubble">
                <div class="bubble-head">
                  <span class="badge ${main.status === 'celebrating' || main.status === 'praising' ? 'celebrating' : main.status === 'error' ? 'error' : main.status === 'sleeping' ? 'sleeping' : ''}">
                    ✦ ${escHtml(statusLabel)}
                  </span>
                  <span style="font-size:11px;opacity:.75">
                    ${main.active ? `本轮工具 ${main.turnToolCount || 0} 次 · ${main.elapsedSec || 0}s` : subs.length ? `子代理 ${subs.length} 只` : '点击头像可摸头~'}
                  </span>
                </div>
                <div class="action-text">${headpat ? '呼噜噜…再摸一下喵～' : escHtml(main.actionText)}</div>
                ${main.praiseLine ? `<div class="praise-text">✨「${escHtml(main.praiseLine)}」</div>` : ''}
              </div>
              <div class="avatar-stage">
                <div class="main-pet" id="petTap" title="点我摸摸头~">${renderMainGeminiImg(main.status, headpat, resolveSrc, false, subs.length > 0)}</div>
                ${chibisHtml}
              </div>
            </div>`
      }

      <div class="stats-bar">
        <span class="stat-pill">📘 今日轮次：<b>${st.turnsDone || 0}</b></span>
        <span class="stat-pill">🔧 工具调用：<b>${st.toolCalls || 0}</b></span>
        <span class="stat-pill">🐾 子代理：<b>${st.subagentsSpawned || 0}</b></span>
        <span class="stat-pill">💕 摸头：<b>${st.headpats || 0}</b></span>
      </div>

      ${subsCardsHtml}
      ${compactHtml}
      ${quickBarHtml}

      <div class="controls">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn ${cfg.praiseMode ? 'on' : ''}" id="togglePraise">
            ${cfg.praiseMode ? '★ 夸夸猫猫台词：开' : '☆ 夸夸猫猫台词：关'}
          </button>
        </div>
        <span style="opacity:.72">桌面桌宠：${cfg.desktopRunning ? '运行中 ✓' : '未开启'}</span>
      </div>
    </div>
  `;

  root.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => updateSettings({ displayMode: btn.dataset.mode }));
  });
  document.getElementById('togglePraise')?.addEventListener('click', () =>
    updateSettings({ praiseMode: !cfg.praiseMode })
  );
  document.getElementById('petTap')?.addEventListener('click', async () => {
    headpatUntil = Date.now() + 2600;
    render(latestState, true);
    setTimeout(() => render(latestState, true), 2650);
    try {
      const res = await app.callServerTool({ name: 'app_record_headpat', arguments: {} });
      if (res?.structuredContent) render(res.structuredContent);
    } catch {}
  });

  const newInput = document.getElementById('quickMsgInput');
  if (newInput && hadFocus) newInput.focus();
  document.getElementById('quickSendBtn')?.addEventListener('click', async () => {
    const val = document.getElementById('quickMsgInput')?.value?.trim();
    if (!val) return;
    document.getElementById('quickMsgInput').value = '';
    try {
      await app.sendMessage({ role: 'user', content: [{ type: 'text', text: val }] });
    } catch {}
  });
  root.querySelectorAll('[data-quick]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await app.sendMessage({ role: 'user', content: [{ type: 'text', text: btn.dataset.quick }] });
      } catch {}
    });
  });
}

async function updateSettings(patch) {
  try {
    const res = await app.callServerTool({ name: 'app_update_pet_settings', arguments: patch });
    lastUiError = '';
    if (res?.structuredContent) render(res.structuredContent, true);
  } catch (e) {
    lastUiError = String(e?.message || e);
  }
}

async function refreshState() {
  try {
    const res = await app.callServerTool({ name: 'app_get_pet_state', arguments: {} });
    lastUiError = '';
    if (res?.structuredContent) render(res.structuredContent);
  } catch (e) {
    lastUiError = String(e?.message || e);
    if (!latestState) {
      const compactHist = Array.isArray(state.compactHistory) ? state.compactHistory : [];
  const compactHtml = `<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(20,22,34,0.78);border:1px solid rgba(255,255,255,0.10)">
    <div style="font-size:11.5px;font-weight:600;color:#EEF0F8;margin-bottom:6px">最近自动压缩记录</div>
    ${compactHist.length
      ? compactHist.map((item) => {
          const dt = new Date(item.ts || Date.now());
          const tm = String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0') + ':' + String(dt.getSeconds()).padStart(2, '0');
          return `<div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;line-height:1.5;color:rgba(226,232,248,0.82)">
            <span>${escHtml(item.summary || '上下文已自动压缩瘦身')}</span>
            <span style="opacity:.58;flex-shrink:0">${tm}</span>
          </div>`;
        }).join('')
      : `<div style="font-size:11px;color:rgba(226,232,248,0.52)">暂无自动压缩记录（启用 Antimetro 后自动留痕）</div>`}
  </div>`;

  root.innerHTML = `<div class="wrap"><div class="desktop-hint">状态拉取重试中：${escHtml(lastUiError)}</div></div>`;
    }
  }
}

app.ontoolinput = () => {};
app.ontoolresult = (result) => {
  if (result?.structuredContent) render(result.structuredContent, true);
};
app.onhostcontextchanged = (ctx) => {
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
};

try {
  await app.connect();
  const caps = app.getHostCapabilities();
  canMessage = Boolean(caps?.message);
  const ctx = app.getHostContext();
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
} catch (e) {
  const compactHist = Array.isArray(state.compactHistory) ? state.compactHistory : [];
  const compactHtml = `<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(20,22,34,0.78);border:1px solid rgba(255,255,255,0.10)">
    <div style="font-size:11.5px;font-weight:600;color:#EEF0F8;margin-bottom:6px">最近自动压缩记录</div>
    ${compactHist.length
      ? compactHist.map((item) => {
          const dt = new Date(item.ts || Date.now());
          const tm = String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0') + ':' + String(dt.getSeconds()).padStart(2, '0');
          return `<div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;line-height:1.5;color:rgba(226,232,248,0.82)">
            <span>${escHtml(item.summary || '上下文已自动压缩瘦身')}</span>
            <span style="opacity:.58;flex-shrink:0">${tm}</span>
          </div>`;
        }).join('')
      : `<div style="font-size:11px;color:rgba(226,232,248,0.52)">暂无自动压缩记录（启用 Antimetro 后自动留痕）</div>`}
  </div>`;

  root.innerHTML = `<div class="wrap"><div class="desktop-hint">MCP App 连接失败：${escHtml(String(e?.message || e))}</div></div>`;
}

await refreshState();
setInterval(refreshState, 900);
