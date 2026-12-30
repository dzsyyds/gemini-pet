import { createSettingsPanel } from './composer/settings-panel.js';

const APP_ROOT = document.getElementById('gp-local-app');
const AUTH_GATE = document.getElementById('gp-auth-gate');
const DIAG_ROOT = document.getElementById('gp-diag-card');
const SETTINGS_MOUNT = document.getElementById('gp-settings-mount');
const TOAST_EL = document.getElementById('gp-toast');

let hubToken = typeof window.__GP_HUB_TOKEN__ === 'string' ? window.__GP_HUB_TOKEN__.trim() : '';
let stateData = null;
let healthData = null;
let debugData = null;
let quotaInfo = null;
let manualPose = '';
let sseSource = null;
let toastTimer = null;

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg, isErr = false) {
  if (!TOAST_EL) return;
  TOAST_EL.textContent = msg;
  TOAST_EL.className = 'gp-toast show' + (isErr ? ' is-err' : '');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    TOAST_EL.classList.remove('show');
  }, 2200);
}

async function apiFetch(urlPath, { method = 'GET', body = null, auth = true } = {}) {
  const headers = {};
  if (auth && hubToken) headers['X-Gemini-Pet-Token'] = hubToken;
  if (body !== null) headers['Content-Type'] = 'application/json; charset=utf-8';
  const res = await fetch(urlPath, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });
  let data = null;
  try { data = await res.json(); } catch {}
  return { ok: res.ok, status: res.status, data };
}

function buildRedactedDiagnostics() {
  const cb = healthData?.composerBridge || {};
  const ls = stateData?.lsBridge || stateData?.quota || {};
  return {
    version: healthData?.version || '1.0.0',
    hub: {
      ok: Boolean(healthData?.ok),
      port: healthData?.port ?? null,
    },
    desktop: {
      petExeExists: Boolean(healthData?.petExeExists),
      desktopRunning: Boolean(healthData?.desktopRunning),
      displayMode: stateData?.settings?.displayMode || 'unknown',
    },
    cdp: {
      port: cb.port ?? 9000,
      attachedPages: Number(cb.attachedPages || 0),
      mode: Number(cb.attachedPages || 0) > 0 ? 'dual_attached' : 'desktop_only_fallback',
    },
    lsBridge: {
      connected: Boolean(ls?.connected ?? (typeof quotaInfo?.fivePct === 'number')),
      summary: quotaInfo?.summaryText || '',
    },
    runtime: {
      convCount: debugData?.convCount ?? null,
      lastParseError: debugData?.lastParseError || null,
      dpr: typeof window.devicePixelRatio === 'number' ? window.devicePixelRatio : 1,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      skin: stateData?.settings?.skin || 'default',
    },
    generatedAt: new Date().toISOString(),
  };
}

function renderDiagnosticsCard() {
  if (!DIAG_ROOT) return;
  const hubOk = Boolean(healthData?.ok);
  const cdpPages = Number(healthData?.composerBridge?.attachedPages || 0);
  const deskRunning = Boolean(healthData?.desktopRunning);
  const lsOk = Boolean(quotaInfo && (typeof quotaInfo.fivePct === 'number' || typeof quotaInfo.weekPct === 'number'));
  const ver = healthData?.version || '1.0.0';
  const port = healthData?.port || location.port || '47921';
  const dpr = Math.round((window.devicePixelRatio || 1) * 100);
  const degraded = hubOk && cdpPages === 0;

  DIAG_ROOT.innerHTML = `
    <div class="gp-diag-head">
      <div class="gp-diag-title-wrap">
        <span class="gp-dot ${hubOk ? 'ok' : 'err'}"></span>
        <span class="gp-diag-title">运行态诊断</span>
        <span class="gp-ver">v${esc(ver)}</span>
      </div>
      <div class="gp-diag-actions">
        <button type="button" class="gp-btn" id="gp-diag-refresh">刷新</button>
        <button type="button" class="gp-btn" id="gp-diag-copy">复制报告</button>
      </div>
    </div>
    <div class="gp-diag-grid">
      <div class="gp-stat">
        <span class="gp-stat-label"><span class="gp-dot ${hubOk ? 'ok' : 'err'}"></span>本地状态中心</span>
        <span class="gp-stat-val">${hubOk ? `127.0.0.1:${esc(port)}` : '未连接'}</span>
      </div>
      <div class="gp-stat">
        <span class="gp-stat-label"><span class="gp-dot ${cdpPages > 0 ? 'ok' : 'warn'}"></span>IDE CDP 9000</span>
        <span class="gp-stat-val">${cdpPages > 0 ? `已挂载 ${cdpPages} 页` : '未连接 · 纯桌面模式'}</span>
      </div>
      <div class="gp-stat">
        <span class="gp-stat-label"><span class="gp-dot ${deskRunning ? 'ok' : 'warn'}"></span>桌面悬浮桌宠</span>
        <span class="gp-stat-val">${deskRunning ? `运行中 · ${dpr}% DPI` : (healthData?.petExeExists ? '未运行' : '缺少 EXE')}</span>
      </div>
      <div class="gp-stat">
        <span class="gp-stat-label"><span class="gp-dot ${lsOk ? 'ok' : 'muted'}"></span>LS 额度桥</span>
        <span class="gp-stat-val">${lsOk ? esc(quotaInfo.summaryText || `${quotaInfo.fivePct ?? '--'}%`) : '等待 IDE 同步'}</span>
      </div>
    </div>
    ${degraded ? `
      <div class="gp-diag-banner">
        <strong>纯桌面降级运行中：</strong>未检测到 Antigravity CDP 9000 端口，桌面宠与本设置页可正常使用。如需开启输入框内小宠、上下文仪表盘与一键审批，请使用启动参数 <code>--remote-debugging-port=9000</code> 启动 Antigravity。
      </div>
    ` : ''}
    ${debugData?.lastParseError ? `
      <div class="gp-diag-err">最近解析错误：${esc(debugData.lastParseError)}</div>
    ` : ''}
  `;

  DIAG_ROOT.querySelector('#gp-diag-refresh')?.addEventListener('click', () => refreshAll(true));
  DIAG_ROOT.querySelector('#gp-diag-copy')?.addEventListener('click', async () => {
    const text = JSON.stringify(buildRedactedDiagnostics(), null, 2);
    try {
      await navigator.clipboard.writeText(text);
      showToast('诊断报告已复制（已脱敏）');
    } catch {
      showToast('复制失败，请手动查看控制台', true);
    }
  });
}

const settingsPanel = createSettingsPanel({
  getState: () => stateData,
  sendCmd: (cmd) => { void handleCommand(cmd); },
  getQuotaThreshold: () => Number(stateData?.settings?.quotaThreshold || 5),
  getQuotaInfo: () => quotaInfo,
  reEvaluateQuota: () => { void refreshQuota(); },
  getManualPose: () => manualPose,
  setManualPose: (pose) => { manualPose = pose || ''; },
  resetPetPosition: () => { void apiFetch('/demo', { method: 'POST', body: { scene: 'idle' } }); },
  findMount: () => (SETTINGS_MOUNT ? { panel: SETTINGS_MOUNT, mountParent: SETTINGS_MOUNT } : null),
  defaultExpanded: true,
  render: () => {
    renderDiagnosticsCard();
    if (hubToken && stateData) settingsPanel.ensureSettingsMounted();
  },
});

async function handleCommand(cmd) {
  if (!cmd || !hubToken) return;
  try {
    if (cmd.type === 'settings') {
      const r = await apiFetch('/settings', { method: 'POST', body: cmd.patch || {} });
      if (r.ok && r.data) stateData = r.data;
      else showToast(`保存失败 (HTTP ${r.status})`, true);
    } else if (cmd.type === 'webhookTest') {
      const r = await apiFetch('/webhook/test', { method: 'POST', body: { url: cmd.url || '' } });
      settingsPanel.handleEvent({
        type: 'webhookTestResult',
        ...(r.data || { ok: false, error: `HTTP ${r.status}` }),
      });
      return;
    } else if (cmd.type === 'deleteFact') {
      const r = await apiFetch(`/memory/facts/${encodeURIComponent(cmd.id)}`, { method: 'DELETE' });
      if (!r.ok) showToast(`删除失败 (HTTP ${r.status})`, true);
    } else if (cmd.type === 'clearMemory') {
      const r = await apiFetch('/memory/facts', { method: 'DELETE' });
      if (!r.ok) showToast(`清空记忆失败 (HTTP ${r.status})`, true);
    } else if (cmd.type === 'clearConversations') {
      const r = await apiFetch('/conversations', { method: 'DELETE' });
      if (!r.ok) showToast(`清空会话失败 (HTTP ${r.status})`, true);
    }
    await refreshAll(false);
  } catch (err) {
    showToast(err?.message || '请求异常', true);
  }
}

async function refreshQuota() {
  if (!hubToken) return;
  try {
    const r = await apiFetch('/meter/quota');
    if (r.ok && r.data) {
      const q = r.data.quota || r.data;
      if (q) {
        quotaInfo = {
          fivePct: typeof q.fivePct === 'number' ? q.fivePct : (typeof q.gemini?.fiveHourPct === 'number' ? q.gemini.fiveHourPct : undefined),
          weekPct: typeof q.weekPct === 'number' ? q.weekPct : (typeof q.gemini?.weeklyPct === 'number' ? q.gemini.weeklyPct : undefined),
          summaryText: q.summaryText || '',
        };
      }
    }
  } catch {}
  renderDiagnosticsCard();
}

async function refreshAll(notify = false) {
  try {
    const h = await apiFetch('/health', { auth: false });
    if (h.ok && h.data) healthData = h.data;
  } catch {}

  if (!hubToken) {
    renderDiagnosticsCard();
    if (AUTH_GATE) AUTH_GATE.style.display = 'block';
    if (SETTINGS_MOUNT) SETTINGS_MOUNT.style.display = 'none';
    return;
  }

  const [st, dbg] = await Promise.all([
    apiFetch('/state'),
    apiFetch('/debug'),
  ]);

  if (st.status === 401) {
    hubToken = '';
    renderDiagnosticsCard();
    if (AUTH_GATE) {
      AUTH_GATE.style.display = 'block';
      const errEl = AUTH_GATE.querySelector('#gp-auth-err');
      if (errEl) errEl.textContent = '令牌无效或已过期，请重新粘贴 hub.token 内容。';
    }
    if (SETTINGS_MOUNT) SETTINGS_MOUNT.style.display = 'none';
    return;
  }

  if (st.ok && st.data) stateData = st.data;
  if (dbg.ok && dbg.data) debugData = dbg.data;

  if (AUTH_GATE) AUTH_GATE.style.display = 'none';
  if (SETTINGS_MOUNT) SETTINGS_MOUNT.style.display = 'block';

  await refreshQuota();
  renderDiagnosticsCard();
  settingsPanel.ensureSettingsMounted();
  connectSse();
  if (notify) showToast('已刷新运行态');
}

function connectSse() {
  if (sseSource || !hubToken) return;
  try {
    sseSource = new EventSource(`/events?token=${encodeURIComponent(hubToken)}`);
    sseSource.onmessage = (ev) => {
      try {
        const next = JSON.parse(ev.data);
        if (next && next.settings) {
          stateData = next;
          renderDiagnosticsCard();
          settingsPanel.ensureSettingsMounted();
        }
      } catch {}
    };
    sseSource.onerror = () => {
      try { sseSource.close(); } catch {}
      sseSource = null;
    };
  } catch {}
}

function bindAuthGate() {
  const btn = document.getElementById('gp-auth-submit');
  const inp = document.getElementById('gp-auth-input');
  const errEl = document.getElementById('gp-auth-err');
  if (!btn || !inp) return;
  const submit = async () => {
    const val = inp.value.trim();
    if (!val) {
      if (errEl) errEl.textContent = '请输入本地 hub.token 令牌内容。';
      return;
    }
    if (errEl) errEl.textContent = '';
    hubToken = val;
    inp.value = '';
    await refreshAll(true);
  };
  btn.addEventListener('click', submit);
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submit();
  });
}

if (APP_ROOT) {
  bindAuthGate();
  void refreshAll(false);
}
