import { SETTINGS_SEC_ID, findSettingsSectionMount } from './ag-adapter.js';
import { getSkinTokens, applySkinTokens } from '../skin-tokens.js';
import { HEAD_ACCESSORY_OPTIONS } from '../shared/head-accessory-overlay.js';

function isBlockedWebhookIpClient(rawIp) {
  const ip = String(rawIp || '').trim().toLowerCase().replace(/^\[|\]$/g, '').split('%')[0];
  if (!ip) return true;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
    const parts = ip.split('.').map(Number);
    if (parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
    const [a, b] = parts;
    return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  if (ip.includes(':')) {
    if (ip === '::' || ip === '::1' || ip === '0:0:0:0:0:0:0:0' || ip === '0:0:0:0:0:0:0:1') return true;
    const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip);
    if (mapped) return isBlockedWebhookIpClient(mapped[1]);
    if (/^::ffff:[0-9a-f]{1,4}:[0-9a-f]{1,4}$/i.test(ip)) return true;
    const first = parseInt(ip.split(':')[0] || '0', 16);
    if (Number.isFinite(first) && ((first & 0xfe00) === 0xfc00 || (first & 0xffc0) === 0xfe80 || (first & 0xff00) === 0xff00)) return true;
  }
  return false;
}

export function validateWebhookUrlInput(raw) {
  const val = String(raw || '').trim();
  if (!val) return { ok: true, empty: true, error: '' };
  if (!/^https?:\/\//i.test(val)) {
    return { ok: false, empty: false, error: 'URL 需以 http:// 或 https:// 开头' };
  }
  let parsed;
  try {
    parsed = new URL(val);
  } catch {
    return { ok: false, empty: false, error: 'Webhook URL 格式无效' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, empty: false, error: 'URL 需以 http:// 或 https:// 开头' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, empty: false, error: '不支持包含账号密码的 Webhook 地址' };
  }
  const host = String(parsed.hostname || '').trim().toLowerCase().replace(/^\[|\]$/g, '').replace(/\.+$/, '');
  if (
    !host ||
    (!host.includes('.') && !host.includes(':')) ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal' ||
    isBlockedWebhookIpClient(host)
  ) {
    return { ok: false, empty: false, error: '不支持本机、内网或受禁止的 Webhook 地址' };
  }
  return { ok: true, empty: false, error: '' };
}

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function detectHostLightTheme(panel) {
  try {
    const candidates = [panel, panel?.parentElement, document.body, document.documentElement];
    for (const el of candidates) {
      if (!el) continue;
      const bg = getComputedStyle(el).backgroundColor;
      const m = bg && bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/i);
      if (!m) continue;
      const alpha = m[4] === undefined ? 1 : Number(m[4]);
      if (alpha < 0.2) continue;
      const lum = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
      return lum > 145;
    }
  } catch {}
  return false;
}

function toggleBtnHtml(attrName, checked, ariaLabel) {
  return '<button type="button" class="gps-toggle" role="switch" aria-checked="' +
    (checked ? 'true' : 'false') + '" aria-label="' + esc(ariaLabel) + '" ' + attrName + '="1"></button>';
}

function helpBadgeHtml(tip) {
  if (!tip) return '';
  return '<span class="gps-help" title="' + esc(tip) + '" aria-label="' + esc(tip) + '">?</span>';
}

function formatCompactQuota(quotaInfo) {
  if (!quotaInfo) return '';
  const parts = [];
  if (typeof quotaInfo.fivePct === 'number') parts.push('5h ' + quotaInfo.fivePct + '%');
  if (typeof quotaInfo.weekPct === 'number') parts.push('周 ' + quotaInfo.weekPct + '%');
  if (parts.length) return parts.join(' · ');
  return quotaInfo.summaryText || '';
}

const COLLAPSE_STORAGE_KEY = 'gp_settings_collapsed_v1';

const WEBHOOK_TEMPLATE_LIST = [
  { id: 'bark', label: 'Bark', url: 'https://api.day.app/<KEY>/' },
  { id: 'ntfy', label: 'ntfy', url: 'https://ntfy.sh/<TOPIC>' },
  { id: 'feishu', label: '飞书', url: 'https://open.feishu.cn/open-apis/bot/v2/hook/<TOKEN>' },
  { id: 'dingtalk', label: '钉钉', url: 'https://oapi.dingtalk.com/robot/send?access_token=<TOKEN>' },
  { id: 'telegram', label: 'Telegram', url: 'https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>' },
];

function detectWebhookLabel(url) {
  const s = String(url || '').trim().toLowerCase();
  if (!s) return '未配置';
  if (s.includes('feishu.cn') || s.includes('larksuite.com')) return '已配置 · 飞书';
  if (s.includes('dingtalk.com')) return '已配置 · 钉钉';
  if (s.includes('api.telegram.org')) return '已配置 · Telegram';
  if (s.includes('api.day.app') || s.includes('/push')) return '已配置 · Bark';
  if (s.includes('ntfy.')) return '已配置 · ntfy';
  return '已配置 · 自定义';
}

function loadCollapsedPref() {
  try {
    const raw = globalThis.localStorage?.getItem?.(COLLAPSE_STORAGE_KEY);
    if (raw === '0' || raw === 'false') return false;
  } catch {}
  return true;
}

function saveCollapsedPref(collapsed) {
  try {
    globalThis.localStorage?.setItem?.(COLLAPSE_STORAGE_KEY, collapsed ? '1' : '0');
  } catch {}
}

export function createSettingsPanel({
  getState,
  sendCmd,
  getQuotaThreshold,
  getQuotaInfo,
  reEvaluateQuota,
  getManualPose,
  setManualPose,
  resetPetPosition,
  onPersonaPreview = null,
  findMount = findSettingsSectionMount,
  defaultExpanded = false,
  render,
}) {
  let lastSettingsSig = '';
  let activeTab = 'appearance';
  let isCollapsed = defaultExpanded ? false : loadCollapsedPref();
  let promptFoldOpen = false;
  let webhookFoldOpen = false;
  let webhookTestStatus = '';
  let webhookTesting = false;
  let modelFoldOpen = false;
  let reportFoldOpen = false;
  let dataFoldOpen = false;
  let lastSavedKey = '';
  let savedTimer = null;
  const armConfirmTimers = new Map();

  function applyThemeAndAccent(sec, panel, skinId) {
    const isLight = detectHostLightTheme(panel);
    sec.setAttribute('data-gps-theme', isLight ? 'light' : 'dark');
    applySkinTokens(sec, skinId, isLight);
    return isLight;
  }

  function flashSaved(sec, key = 'global') {
    lastSavedKey = key;
    const badge = sec.querySelector('[data-gps-saved="1"]');
    if (badge) badge.classList.add('show');
    if (savedTimer) clearTimeout(savedTimer);
    savedTimer = setTimeout(() => {
      lastSavedKey = '';
      const b = document.getElementById(SETTINGS_SEC_ID)?.querySelector('[data-gps-saved="1"]');
      if (b) b.classList.remove('show');
    }, 1200);
  }

  function bindTwoStepDanger(btn, idleLabel, onConfirm) {
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.dataset.armed === '1') {
        btn.dataset.armed = '';
        const prevT = armConfirmTimers.get(btn);
        if (prevT) clearTimeout(prevT);
        armConfirmTimers.delete(btn);
        btn.textContent = idleLabel;
        onConfirm();
        return;
      }
      btn.dataset.armed = '1';
      btn.textContent = '再点确认';
      const t = setTimeout(() => {
        btn.dataset.armed = '';
        btn.textContent = idleLabel;
        armConfirmTimers.delete(btn);
      }, 2600);
      armConfirmTimers.set(btn, t);
    });
  }

  function closeHostSettingsDialog(sec, panel) {
    const dialog = panel?.closest?.('[role="dialog"]') || sec.closest?.('[role="dialog"]');
    if (dialog) {
      const closeBtn = dialog.querySelector(
        'button[aria-label*="Close" i], button[aria-label*="关闭"], button[title*="Close" i], button[title*="关闭"]'
      );
      if (closeBtn && !sec.contains(closeBtn)) {
        closeBtn.click();
        return;
      }
      try {
        dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true }));
      } catch {}
    }
  }

  function ensureSettingsMounted() {
    const found = findMount();
    if (!found) return false;
    const { panel, mountParent } = found;

    let sec = document.getElementById(SETTINGS_SEC_ID);
    if (sec && !panel.contains(sec)) {
      try { sec.remove(); } catch {}
      sec = null;
    }
    if (!sec) {
      sec = document.createElement('div');
      sec.id = SETTINGS_SEC_ID;
      sec.className = 'space-y-2';
      sec.setAttribute('data-ag-no-i18n', '');
      sec.setAttribute('data-ag-owned', '1');
      sec.setAttribute('data-prism-ignore', '1');
      mountParent.appendChild(sec);
      lastSettingsSig = '';
    }

    const currentState = getState();
    const cfg = currentState?.settings || {};
    const sk = cfg.skin || 'default';
    const headAcc = cfg.headAccessory || 'auto';
    const isLightTheme = applyThemeAndAccent(sec, panel, sk);

    const activeEl = document.activeElement;
    if (activeEl && sec.contains(activeEl) && /^(INPUT|TEXTAREA|SELECT)$/i.test(activeEl.tagName)) {
      return true;
    }

    const en = currentState?.energy || {};
    const mem = currentState?.memory || {};
    const facts = Array.isArray(mem.facts) ? mem.facts : [];
    const aff = currentState?.affinity || {};
    const cp = cfg.chatProvider || {};
    const tonePresets = Array.isArray(currentState?.tonePresets) && currentState.tonePresets.length
      ? currentState.tonePresets
      : [
          { id: 'catgirl', label: '原版猫娘' },
          { id: 'roast_dev', label: '毒舌开发搭子' },
          { id: 'gentle_senpai', label: '温柔学姐' },
          { id: 'tsundere', label: '傲娇猫娘' },
          { id: 'genki', label: '元气少女' },
          { id: 'concise', label: '简洁助手' },
        ];
    const tonePreset = cfg.tonePreset || 'catgirl';
    const customPrompt = cfg.customPrompt || '';
    const bubbleActivity = cfg.bubbleActivity || 'normal';
    const soundOn = cfg.soundEnabled !== false;
    const crossOn = cfg.crossSessionAlert !== false;
    const bgPlan = cfg.bgPlanAlert || 'approval_and_plan';
    const alertSoundOn = cfg.alertSound !== false;
    const remindSec = Number(cfg.approvalRemindSec ?? 120);
    const ambOn = cfg.ambientAiEnabled !== false;
    const qcOn = Boolean(cfg.quickChatPill);
    const ambCd = cfg.ambientCooldown || 'normal';
    const ambCap = Number(cfg.ambientDailyCap ?? 80);
    const sceneOn = cfg.sceneAwareness !== false;
    const subDlgOn = cfg.subagentDialogue !== false;
    const awayWebhookUrl = cfg.awayWebhookUrl || '';
    const whAutoCompact = cfg.webhookOnAutoCompact !== false;
    const whQuota = cfg.webhookOnQuotaAlert !== false;
    const webhookSummary = detectWebhookLabel(awayWebhookUrl);
    const webhookTplBtnsHtml = WEBHOOK_TEMPLATE_LIST.map((t) => (
      '<button type="button" class="gps-ghost-btn" data-gps-wh-tpl="' + esc(t.url) + '" title="填入 ' + esc(t.label) + ' 模板">' + esc(t.label) + '</button>'
    )).join('');
    const ambStats = currentState?.ambientStats || {};
    const ambToday = Number(ambStats.todayCalls || 0);
    const proto = cp.protocol === 'openai' ? 'openai' : 'gemini';
    const qth = getQuotaThreshold();
    const trOn = cfg.tokenReport !== false;
    const cmpOn = cfg.compactNotify !== false;
    const atOn = cfg.desktopAttach !== false;
    const tsOn = cfg.typingSync !== false;
    const pomo = Number(cfg.pomodoroMin ?? 45);
    const ppOn = cfg.pixelProps === true;
    const staticOn = Boolean(cfg.staticFocusMode);
    const quotaInfo = getQuotaInfo();
    const dm = cfg.displayMode || 'both';
    const pm = cfg.praiseMode !== false;
    const qaOn = cfg.quotaAlert !== false;
    const pendingCnt = Number(currentState?.totalPendingCount || 0);

    const availableSkins = Array.isArray(currentState?.availableSkins) && currentState.availableSkins.length
      ? currentState.availableSkins
      : [
          { id: 'default', name: '星光原版' },
          { id: 'sakura', name: '樱花粉恋' },
          { id: 'cyber', name: '赛博冰蓝' },
          { id: 'moonlight', name: '月光银白' },
        ];

    const sig = JSON.stringify({
      tab: activeTab,
      col: isCollapsed,
      pf: promptFoldOpen, wf: webhookFoldOpen, mf: modelFoldOpen, rf: reportFoldOpen, df: dataFoldOpen,
      whu: awayWebhookUrl, whc: whAutoCompact, whq: whQuota, wht: webhookTestStatus, whg: webhookTesting,
      dm, pm, qa: qaOn, tr: trOn, cmp: cmpOn, stf: staticOn, lt: isLightTheme,
      at: atOn, ts: tsOn, pmo: pomo, sk, ha: headAcc,
      skins: availableSkins.map((x) => x.id + ':' + x.name),
      pp: ppOn, qth, qt: formatCompactQuota(quotaInfo), dr: Boolean(cfg.desktopRunning),
      mp: getManualPose() || '', wm: en.workMinutes || 0,
      tp: tonePreset, cp: customPrompt, ba: bubbleActivity, snd: soundOn,
      pr: proto, bu: cp.baseUrl || '', md: cp.model || '', ak: Boolean(cp.apiKeyConfigured),
      af: aff.label || '', fc: facts.map((f) => f.id + ':' + f.text),
      co: Boolean(currentState?.chatOnline), cs: crossOn, bp: bgPlan, as: alertSoundOn, rs: remindSec,
      am: ambOn, qc: qcOn, ac: ambCd, ap: ambCap, atd: ambToday, sc: sceneOn, sd: subDlgOn, pc: pendingCnt,
    });
    if (sig === lastSettingsSig && sec.childElementCount > 0) return true;
    lastSettingsSig = sig;

    const skinCardsHtml = availableSkins.map((item) => {
      const sw = getSkinTokens(item.id, isLightTheme).accent;
      return '<button type="button" class="gps-skin-pill ' + (sk === item.id ? 'active' : '') + '" data-gps-skin="' + esc(item.id) + '" title="' + esc(item.description || item.name) + '">' +
        '<span class="gps-skin-swatch" style="background:' + esc(sw) + '"></span>' +
        '<span>' + esc(item.name || item.id) + '</span>' +
      '</button>';
    }).join('');

    const toneBtnsHtml = tonePresets.map((t) => (
      '<button type="button" class="gps-pill-btn ' + (t.id === tonePreset ? 'active' : '') + '" data-gps-tone-btn="' + esc(t.id) + '" title="' + esc(t.desc || t.label) + '">' + esc(t.label) + '</button>'
    )).join('');

    const factsHtml = facts.length
      ? facts.map((f) => (
          '<span class="gps-fact-chip">' + esc(f.text || f) + '<button type="button" class="gps-fact-del" data-gps-del-fact="' + esc(f.id || '') + '" title="忘掉这条记忆">×</button></span>'
        )).join('')
      : '<span class="gps-empty-note">暂无长期记忆，日常陪伴中会自动记录个人习惯</span>';

    const dmLabel = dm === 'both' ? '双开' : dm === 'desktop' ? '仅桌面' : '仅内置';
    const desktopBadge = cfg.desktopRunning ? '桌面在线' : dmLabel;
    const activeSkinItem = availableSkins.find((x) => x.id === sk);
    const activeSkinName = activeSkinItem?.name || sk;
    const quotaCompact = formatCompactQuota(quotaInfo);
    const metaText = (aff.label || 'Lv.1') + ' · 专注 ' + (en.workMinutes || 0) + 'm' + (quotaCompact ? ' · ' + quotaCompact : '');
    const promptLen = customPrompt.trim().length;
    const promptSummary = promptLen ? ('已填 ' + promptLen + ' 字') : '点击补充称呼与偏好';
    const aiQuotaBadge = ambToday + '/' + (ambCap === 0 ? '∞' : ambCap);
    const modelName = cp.model || 'gemini-flash-lite-latest';
    const modelSummary = (proto === 'openai' ? 'OpenAI' : 'Gemini') + ' · ' + modelName + (cp.apiKeyConfigured ? ' · 已配Key' : '');
    const reportSummary = '夸夸 · Token · 自动压缩 · ' + (qaOn ? ('低额度<' + qth + '%') : '预警关');

    const headAccBtnsHtml = HEAD_ACCESSORY_OPTIONS.map((item) => (
      '<button type="button" class="gps-btn ' + (headAcc === item.id ? 'active' : '') + '" data-gps-head-acc="' + esc(item.id) + '" title="' + esc(item.title) + '">' + esc(item.label) + '</button>'
    )).join('');

    let tabBodyHtml = '';
    if (activeTab === 'appearance') {
      tabBodyHtml =
        '<div class="gps-row gps-row-stack">' +
          '<div class="gps-label-row"><span class="gps-label">角色换装皮肤</span>' + helpBadgeHtml('切换皮肤实时同步主题点缀色，支持热插拔 skins 目录') + '</div>' +
          '<div class="gps-skin-row">' + skinCardsHtml + '</div>' +
        '</div>' +
        '<div class="gps-row gps-row-stack">' +
          '<div class="gps-label-row"><span class="gps-label">头顶小配饰</span>' + helpBadgeHtml('皮肤自适应矢量头饰，自动模式在深夜或打盹时戴上星月小睡帽') + '</div>' +
          '<div class="gps-tone-wrap">' + headAccBtnsHtml + '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">显示模式</span>' + helpBadgeHtml('选择输入框边沿内置、Windows 桌面悬浮宠或双开') + '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (dm === 'in_app' ? 'active' : '') + '" data-gps-mode="in_app">仅内置</button>' +
            '<button type="button" class="gps-btn ' + (dm === 'desktop' ? 'active' : '') + '" data-gps-mode="desktop">仅桌面</button>' +
            '<button type="button" class="gps-btn ' + (dm === 'both' ? 'active' : '') + '" data-gps-mode="both">双开</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">输入框姿态</span>' + helpBadgeHtml('支持按住拖拽、右键切换趴着与双击摸头') + '</div>' +
          '<div class="gps-inline">' +
            '<div class="gps-seg">' +
              '<button type="button" class="gps-btn ' + (getManualPose() === '' ? 'active' : '') + '" data-gps-pose="stand">站立</button>' +
              '<button type="button" class="gps-btn ' + (getManualPose() === 'loaf' ? 'active' : '') + '" data-gps-pose="loaf">托腮趴着</button>' +
            '</div>' +
            '<button type="button" class="gps-ghost-btn" data-gps-reset="1" title="将输入框边沿小宠恢复到默认位置">归位</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row gps-row-stack">' +
          '<div class="gps-label-row"><span class="gps-label">快捷挂件与联动</span>' + helpBadgeHtml('控制桌面磁吸贴合、敲码节奏跟随与像素小挂件') + '</div>' +
          '<div class="gps-grid-3">' +
            '<div class="gps-cap-toggle" title="桌面宠自动贴合活跃窗口上沿">' +
              '<span>桌面磁吸</span>' + toggleBtnHtml('data-gps-attach-toggle', atOn, '桌面磁吸') +
            '</div>' +
            '<div class="gps-cap-toggle" title="随键盘输入节奏轻快律动">' +
              '<span>敲码同步</span>' + toggleBtnHtml('data-gps-typing-toggle', tsOn, '敲码同步') +
            '</div>' +
            '<div class="gps-cap-toggle" title="在输入框上沿显示像素小猫、小怪与盆栽">' +
              '<span>像素挂件</span>' + toggleBtnHtml('data-gps-props-toggle', ppOn, '像素小伙伴挂件') +
            '</div>' +
          '</div>' +
        '</div>';
    } else if (activeTab === 'ai') {
      tabBodyHtml =
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">伴随式真 AI</span>' + helpBadgeHtml('点击桌宠、报错连击或长任务收工时主动自然搭话，附一键接茬胶囊') + '</div>' +
          toggleBtnHtml('data-gps-amb-toggle', ambOn, '伴随式真 AI') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">常驻随手聊胶囊</span>' + helpBadgeHtml('开启后在桌宠旁常驻「随手聊」入口；关闭时悬停桌宠或按 Alt+G 呼出') + '</div>' +
          toggleBtnHtml('data-gps-quickchat-toggle', qcOn, '常驻随手聊胶囊') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">气泡活跃度</span>' + helpBadgeHtml('控制日常零消耗本地冒泡闲聊频率') + '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'quiet' ? 'active' : '') + '" data-gps-activity="quiet">安静</button>' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'normal' ? 'active' : '') + '" data-gps-activity="normal">适中</button>' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'lively' ? 'active' : '') + '" data-gps-activity="lively">活泼</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row gps-row-stack">' +
          '<div class="gps-label-row"><span class="gps-label">人设语气预设</span>' + helpBadgeHtml('切换对话与伴随旁白的口吻风格') + '</div>' +
          '<div class="gps-tone-wrap">' + toneBtnsHtml + '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-dual">' +
            '<div class="gps-dual-cell">' +
              '<div class="gps-label-row"><span class="gps-label">主动冷却</span>' + helpBadgeHtml('主动搭话最小触发间隔') + '</div>' +
              '<div class="gps-seg">' +
                '<button type="button" class="gps-btn ' + (ambCd === 'quiet' ? 'active' : '') + '" data-gps-ambcd="quiet">6m</button>' +
                '<button type="button" class="gps-btn ' + (ambCd === 'normal' ? 'active' : '') + '" data-gps-ambcd="normal">3m</button>' +
                '<button type="button" class="gps-btn ' + (ambCd === 'lively' ? 'active' : '') + '" data-gps-ambcd="lively">1.5m</button>' +
              '</div>' +
            '</div>' +
            '<div class="gps-dual-cell">' +
              '<div class="gps-label-row"><span class="gps-label">每日上限</span>' + helpBadgeHtml('每日主动 AI 调用上限，0 为不限次') + '</div>' +
              '<div class="gps-inline">' +
                '<input type="number" class="gps-num" min="0" max="500" value="' + ambCap + '" data-gps-ambcap-input="1" title="每日主动 AI 调用上限 (0=不限)" />' +
                '<span class="gps-unit">次/天</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<details class="gps-fold" data-gps-prompt-fold="1"' + (promptFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span class="gps-label-row"><span class="gps-label">自定义人设补充</span>' + helpBadgeHtml('追加称呼或偏好（最多 600 字，自动去 AI 客服腔）') + '</span>' +
              '<span class="gps-fold-meta">' + esc(promptSummary) + '</span>' +
            '</summary>' +
            '<div class="gps-fold-body">' +
              '<textarea class="gps-textarea" data-gps-prompt="1" placeholder="例如：叫我阿哲，我是全栈工程师，喜欢简短吐槽风格...">' + esc(customPrompt) + '</textarea>' +
              '<div class="gps-inline" style="justify-content:flex-end">' +
                '<button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">保存人设</button>' +
              '</div>' +
            '</div>' +
          '</details>' +
        '</div>';
    } else if (activeTab === 'remind') {
      tabBodyHtml =
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">跨对话待确认提醒</span>' + helpBadgeHtml('后台窗口或标签页卡在 Allow/Reject 时在桌宠顶部堆叠卡片提示') + '</div>' +
          toggleBtnHtml('data-gps-cross-toggle', crossOn, '跨对话待确认提醒') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">提醒策略</span>' + helpBadgeHtml('控制审批之外是否同时提醒方案待拍板与后台轮次完结') + '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (bgPlan === 'approval_only' ? 'active' : '') + '" data-gps-bgplan="approval_only">仅审批</button>' +
            '<button type="button" class="gps-btn ' + (bgPlan === 'approval_and_plan' ? 'active' : '') + '" data-gps-bgplan="approval_and_plan">审批+方案</button>' +
            '<button type="button" class="gps-btn ' + (bgPlan === 'all' ? 'active' : '') + '" data-gps-bgplan="all">全开</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">二次轻催间隔</span>' + helpBadgeHtml('长时间未审批时再次轻提示的间隔') + '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (remindSec === 0 ? 'active' : '') + '" data-gps-remind="0">不重催</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 60 ? 'active' : '') + '" data-gps-remind="60">60s</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 120 ? 'active' : '') + '" data-gps-remind="120">120s</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 300 ? 'active' : '') + '" data-gps-remind="300">300s</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row gps-row-stack">' +
          '<div class="gps-label-row"><span class="gps-label">声音与防打扰</span>' + helpBadgeHtml('静默防打扰与轻提示音效总控') + '</div>' +
          '<div class="gps-grid-2x2">' +
            '<div class="gps-cap-toggle" title="一键暂停随机小动作冒泡与自主散步巡逻，仅保留真实 AI 与审批提醒">' +
              '<span>专注静态模式</span>' + toggleBtnHtml('data-gps-static-toggle', staticOn, '专注静态模式') +
            '</div>' +
            '<div class="gps-cap-toggle" title="全屏游戏黑名单自动隐身休眠；退出游戏/AFK 回归自然搭话，不传 URL 隐私">' +
              '<span>全屏游戏静默</span>' + toggleBtnHtml('data-gps-scene-toggle', sceneOn, '全屏游戏静默') +
            '</div>' +
            '<div class="gps-cap-toggle" title="摸头呼噜、弹性落点、回复完成等零素材轻提示音">' +
              '<span>Web Audio 轻音效</span>' + toggleBtnHtml('data-gps-sound-toggle', soundOn, 'Web Audio 轻音效') +
            '</div>' +
            '<div class="gps-cap-toggle" title="后台审批卡片浮出或二次轻催时播放轻提示音">' +
              '<span>待确认卡片提醒音</span>' + toggleBtnHtml('data-gps-alertsound-toggle', alertSoundOn, '待确认卡片提醒音') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-label-row"><span class="gps-label">久坐喝水番茄钟</span>' + helpBadgeHtml('连续专注达设定时长后端出奶茶提醒休息') + '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (pomo === 0 ? 'active' : '') + '" data-gps-pomo="0">关闭</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 30 ? 'active' : '') + '" data-gps-pomo="30">30m</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 45 ? 'active' : '') + '" data-gps-pomo="45">45m</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 60 ? 'active' : '') + '" data-gps-pomo="60">60m</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<details class="gps-fold" data-gps-webhook-fold="1"' + (webhookFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span class="gps-label-row"><span class="gps-label">远程通知 Webhook</span>' + helpBadgeHtml('支持 Bark / ntfy / 飞书 / 钉钉 / Telegram / 通用 JSON；自动走系统代理') + '</span>' +
              '<span class="gps-fold-meta">' + esc(webhookSummary) + '</span>' +
            '</summary>' +
            '<div class="gps-fold-body">' +
              '<div class="gps-inline">' +
                '<input class="gps-input" style="flex:1;min-width:160px" data-gps-webhook-url="1" placeholder="https://api.day.app/<KEY>/ 或机器人 Webhook URL" value="' + esc(awayWebhookUrl) + '" />' +
                '<button type="button" class="gps-ghost-btn is-primary" data-gps-save-webhook="1">保存</button>' +
                '<button type="button" class="gps-ghost-btn" data-gps-test-webhook="1"' + (webhookTesting ? ' disabled' : '') + '>' + (webhookTesting ? '发送中…' : '测试推送') + '</button>' +
              '</div>' +
              '<div class="gps-inline" style="flex-wrap:wrap;gap:4px">' + webhookTplBtnsHtml + '</div>' +
              '<div class="gps-subrow">' +
                '<span class="gps-label">触发事件</span>' +
                '<div class="gps-toggle-pair">' +
                  '<span class="gps-toggle-item"><span>自动压缩</span>' + toggleBtnHtml('data-gps-wh-compact-toggle', whAutoCompact, '自动压缩推送') + '</span>' +
                  '<span class="gps-toggle-item"><span>低额度</span>' + toggleBtnHtml('data-gps-wh-quota-toggle', whQuota, '低额度预警推送') + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="gps-empty-note" data-gps-webhook-status="1"' + (webhookTestStatus ? '' : ' style="display:none"') + '>' + esc(webhookTestStatus) + '</div>' +
            '</div>' +
          '</details>' +
        '</div>';
    } else {
      tabBodyHtml =
        '<div class="gps-row">' +
          '<details class="gps-fold" data-gps-model-fold="1"' + (modelFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span class="gps-label-row"><span class="gps-label">模型与 API Key 配置</span>' + helpBadgeHtml('支持 Gemini 官方流式接口（自动走系统代理）或 OpenAI / 本地 Ollama') + '</span>' +
              '<span class="gps-fold-meta">' + esc(modelSummary) + '</span>' +
            '</summary>' +
            '<div class="gps-fold-body">' +
              '<div class="gps-inline" style="justify-content:space-between">' +
                '<span class="gps-label-row"><span class="gps-label">接口协议</span>' + helpBadgeHtml('官方 Gemini 自动走代理；OpenAI 可接本地 Ollama') + '</span>' +
                '<div class="gps-seg">' +
                  '<button type="button" class="gps-btn ' + (proto === 'gemini' ? 'active' : '') + '" data-gps-proto="gemini">Gemini</button>' +
                  '<button type="button" class="gps-btn ' + (proto === 'openai' ? 'active' : '') + '" data-gps-proto="openai">OpenAI / Ollama</button>' +
                '</div>' +
              '</div>' +
              '<div class="gps-inline">' +
                '<input class="gps-input" style="flex:1;min-width:130px" data-gps-baseurl="1" placeholder="' + (proto === 'openai' ? 'Base URL (如 http://127.0.0.1:11434/v1)' : '官方默认留空') + '" value="' + esc(cp.baseUrl || '') + '" />' +
                '<input class="gps-input" style="width:140px" data-gps-model="1" placeholder="Model 名称" value="' + esc(cp.model || 'gemini-flash-lite-latest') + '" />' +
              '</div>' +
              '<div class="gps-inline">' +
                '<input class="gps-input" type="password" style="flex:1;min-width:140px" data-gps-apikey="1" placeholder="' + (cp.apiKeyConfigured ? '已配置 Key (留空保留)' : 'API Key / 留空用环境变量') + '" value="" />' +
                '<button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">应用</button>' +
                '<button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">清 Key</button>' +
              '</div>' +
            '</div>' +
          '</details>' +
        '</div>' +
        '<div class="gps-row">' +
          '<details class="gps-fold" data-gps-report-fold="1"' + (reportFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span class="gps-label-row"><span class="gps-label">状态播报与额度预警</span>' + helpBadgeHtml('管理子代理夸夸双簧、Token 消耗汇报、自动压缩播报与低额度阈值') + '</span>' +
              '<span class="gps-fold-meta">' + esc(reportSummary) + '</span>' +
            '</summary>' +
            '<div class="gps-fold-body">' +
              '<div class="gps-subrow">' +
                '<div class="gps-label-row"><span class="gps-label">子代理夸夸与双簧</span>' + helpBadgeHtml('子代理完成交接时摸头夸奖并在小分身头顶演出短对白') + '</div>' +
                '<div class="gps-toggle-pair">' +
                  '<span class="gps-toggle-item"><span>夸夸</span>' + toggleBtnHtml('data-gps-praise-toggle', pm, '子代理夸夸') + '</span>' +
                  '<span class="gps-toggle-item"><span>双簧</span>' + toggleBtnHtml('data-gps-subdlg-toggle', subDlgOn, '多分身双簧') + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="gps-subrow">' +
                '<div class="gps-label-row"><span class="gps-label">运行汇报 Token</span>' + helpBadgeHtml('每轮执行结束时展示新输入/输出/缓存命中消耗统计') + '</div>' +
                toggleBtnHtml('data-gps-tok-toggle', trOn, '汇报 Token') +
              '</div>' +
              '<div class="gps-subrow">' +
                '<div class="gps-label-row"><span class="gps-label">自动压缩桌宠播报</span>' + helpBadgeHtml('检测到上下文自动压缩时展示轻量提示与瘦身动作') + '</div>' +
                toggleBtnHtml('data-gps-compact-toggle', cmpOn, '自动压缩桌宠播报') +
              '</div>' +
              '<div class="gps-subrow">' +
                '<div class="gps-label-row"><span class="gps-label">低额度预警</span>' + helpBadgeHtml('模型 5h 或周额度低于设定比例时发出提醒') + '</div>' +
                '<div class="gps-inline">' +
                  '<div class="gps-seg">' +
                    '<button type="button" class="gps-btn ' + (qaOn && qth === 5 ? 'active' : '') + '" data-gps-qth="5">5%</button>' +
                    '<button type="button" class="gps-btn ' + (qaOn && qth === 10 ? 'active' : '') + '" data-gps-qth="10">10%</button>' +
                    '<button type="button" class="gps-btn ' + (qaOn && qth === 20 ? 'active' : '') + '" data-gps-qth="20">20%</button>' +
                    '<button type="button" class="gps-btn ' + (qaOn && qth === 30 ? 'active' : '') + '" data-gps-qth="30">30%</button>' +
                  '</div>' +
                  '<input type="number" class="gps-num" min="1" max="50" value="' + qth + '" title="自定义阈值 (1-50%)" data-gps-qinput="1" />' +
                  toggleBtnHtml('data-gps-quota-toggle', qaOn, '低额度预警') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</details>' +
        '</div>' +
        '<div class="gps-row">' +
          '<details class="gps-fold" data-gps-data-fold="1"' + (dataFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span class="gps-label-row"><span class="gps-label">记忆与会话数据</span>' + helpBadgeHtml('全部数据仅存于本机；点击标签可单条遗忘，清空按钮需二次确认') + '</span>' +
              '<span class="gps-fold-meta">' + facts.length + '/30 条记忆</span>' +
            '</summary>' +
            '<div class="gps-fold-body">' +
              '<div class="gps-inline" style="justify-content:space-between">' +
                '<span class="gps-empty-note">点击标签可单条遗忘，清空需二次点击</span>' +
                '<div class="gps-inline">' +
                  '<button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">清空记忆</button>' +
                  '<button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">清空会话</button>' +
                '</div>' +
              '</div>' +
              '<div class="gps-facts">' + factsHtml + '</div>' +
            '</div>' +
          '</details>' +
        '</div>';
    }

    const toggleLabel = isCollapsed ? '展开 Gemini 娘桌宠设置' : '收起 Gemini 娘桌宠设置';
    sec.innerHTML =
      '<div class="gps-shell' + (isCollapsed ? ' is-collapsed' : '') + '">' +
        '<div class="gps-topbar" data-gps-topbar="1" aria-expanded="' + (isCollapsed ? 'false' : 'true') + '">' +
          '<div class="gps-top-left">' +
            '<span class="gps-dot"></span>' +
            '<span class="gps-brand-title">Gemini 娘桌宠</span>' +
            '<span class="gps-status-pill is-accent">' + esc(desktopBadge) + '</span>' +
            '<span class="gps-skin-tag">' + esc(activeSkinName) + '</span>' +
            '<span class="gps-saved ' + (lastSavedKey ? 'show' : '') + '" data-gps-saved="1">已保存</span>' +
          '</div>' +
          '<div class="gps-top-right">' +
            '<span class="gps-meta">' + esc(metaText) + '</span>' +
            '<button type="button" class="gps-chevron-btn" data-gps-collapse-toggle="1" title="' + toggleLabel + '" aria-label="' + toggleLabel + '" aria-expanded="' + (isCollapsed ? 'false' : 'true') + '">' +
              '<svg class="gps-chevron" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
            '<span class="gps-top-sep" aria-hidden="true"></span>' +
            '<button type="button" class="gps-close" data-gps-close="1" title="关闭设置" aria-label="关闭设置">×</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-drawer">' +
          '<div class="gps-drawer-inner">' +
            '<div class="gps-tabs" role="tablist">' +
              '<button type="button" role="tab" class="gps-tab ' + (activeTab === 'appearance' ? 'active' : '') + '" aria-selected="' + (activeTab === 'appearance' ? 'true' : 'false') + '" data-gps-tab="appearance">' +
                '<span>外观</span>' +
              '</button>' +
              '<button type="button" role="tab" class="gps-tab ' + (activeTab === 'ai' ? 'active' : '') + '" aria-selected="' + (activeTab === 'ai' ? 'true' : 'false') + '" data-gps-tab="ai">' +
                '<span>人设</span><span class="gps-tab-badge">' + esc(aiQuotaBadge) + '</span>' +
              '</button>' +
              '<button type="button" role="tab" class="gps-tab ' + (activeTab === 'remind' ? 'active' : '') + '" aria-selected="' + (activeTab === 'remind' ? 'true' : 'false') + '" data-gps-tab="remind">' +
                '<span>提醒</span>' + (pendingCnt > 0 ? '<span class="gps-tab-badge">' + pendingCnt + '</span>' : '') +
              '</button>' +
              '<button type="button" role="tab" class="gps-tab ' + (activeTab === 'advanced' ? 'active' : '') + '" aria-selected="' + (activeTab === 'advanced' ? 'true' : 'false') + '" data-gps-tab="advanced">' +
                '<span>高级</span><span class="gps-tab-badge">' + facts.length + '/30</span>' +
              '</button>' +
            '</div>' +
            '<div class="gps-body" data-gps-tabpanel="' + esc(activeTab) + '">' +
              tabBodyHtml +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* Event bindings */
    const setCollapsedState = (nextCollapsed) => {
      isCollapsed = Boolean(nextCollapsed);
      saveCollapsedPref(isCollapsed);
      const curSec = document.getElementById(SETTINGS_SEC_ID);
      const shell = curSec?.querySelector?.('.gps-shell');
      const toggleBtn = curSec?.querySelector?.('[data-gps-collapse-toggle]');
      const topbarEl = curSec?.querySelector?.('[data-gps-topbar]');
      if (shell && shell.classList) {
        shell.classList.toggle('is-collapsed', isCollapsed);
        const lbl = isCollapsed ? '展开 Gemini 娘桌宠设置' : '收起 Gemini 娘桌宠设置';
        if (toggleBtn) {
          toggleBtn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
          toggleBtn.setAttribute('title', lbl);
          toggleBtn.setAttribute('aria-label', lbl);
        }
        if (topbarEl) {
          topbarEl.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
        }
        try {
          const parsed = JSON.parse(lastSettingsSig || '{}');
          parsed.col = isCollapsed;
          lastSettingsSig = JSON.stringify(parsed);
        } catch {}
        return;
      }
      ensureSettingsMounted();
    };

    const patchSetting = (cardKey, patch, rerenderPet = false) => {
      if (currentState?.settings) Object.assign(currentState.settings, patch);
      sendCmd({ type: 'settings', patch });
      flashSaved(sec, cardKey);
      ensureSettingsMounted();
      if (rerenderPet) render(true);
    };

    sec.querySelector('[data-gps-topbar]')?.addEventListener('click', (e) => {
      if (e.target?.closest?.('[data-gps-close], [data-gps-collapse-toggle]')) return;
      e.stopPropagation();
      setCollapsedState(!isCollapsed);
    });

    sec.querySelector('[data-gps-collapse-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      setCollapsedState(!isCollapsed);
    });

    sec.querySelector('[data-gps-close]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      closeHostSettingsDialog(sec, panel);
    });

    sec.querySelectorAll('[data-gps-tab]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextTab = btn.getAttribute('data-gps-tab') || 'appearance';
        if (nextTab !== activeTab) {
          activeTab = nextTab;
          ensureSettingsMounted();
        }
      });
    });

    /* Tab 1: 外观 */
    sec.querySelectorAll('[data-gps-skin]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextSkin = btn.getAttribute('data-gps-skin') || 'default';
        applyThemeAndAccent(sec, panel, nextSkin);
        patchSetting('appearance', { skin: nextSkin }, true);
      });
    });
    sec.querySelectorAll('[data-gps-head-acc]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextAcc = btn.getAttribute('data-gps-head-acc') || 'auto';
        patchSetting('appearance', { headAccessory: nextAcc }, true);
      });
    });
    sec.querySelectorAll('[data-gps-mode]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mode = btn.getAttribute('data-gps-mode');
        patchSetting('appearance', { displayMode: mode }, true);
      });
    });
    sec.querySelectorAll('[data-gps-pose]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = btn.getAttribute('data-gps-pose');
        setManualPose(p === 'loaf' ? 'loaf' : '');
        flashSaved(sec, 'appearance');
        ensureSettingsMounted();
        render(true);
      });
    });
    sec.querySelector('[data-gps-reset]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      resetPetPosition();
      flashSaved(sec, 'appearance');
      ensureSettingsMounted();
      render(true);
    });
    sec.querySelector('[data-gps-props-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('appearance', { pixelProps: !ppOn }, true);
    });
    sec.querySelector('[data-gps-attach-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('appearance', { desktopAttach: !atOn });
    });
    sec.querySelector('[data-gps-typing-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('appearance', { typingSync: !tsOn }, true);
    });

    /* Tab 2: 人设 */
    sec.querySelector('[data-gps-amb-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('ai', { ambientAiEnabled: !ambOn });
    });
    sec.querySelector('[data-gps-quickchat-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('ai', { quickChatPill: !qcOn });
    });
    sec.querySelectorAll('[data-gps-activity]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('ai', { bubbleActivity: btn.getAttribute('data-gps-activity') || 'normal' });
      });
    });
    sec.querySelectorAll('[data-gps-tone-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextTone = btn.getAttribute('data-gps-tone-btn') || 'catgirl';
        patchSetting('ai', { tonePreset: nextTone });
        if (typeof onPersonaPreview === 'function') onPersonaPreview(nextTone);
      });
    });
    sec.querySelectorAll('[data-gps-ambcd]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('ai', { ambientCooldown: btn.getAttribute('data-gps-ambcd') || 'normal' });
      });
    });
    const capInp = sec.querySelector('[data-gps-ambcap-input]');
    if (capInp) {
      capInp.addEventListener('change', (e) => {
        e.stopPropagation();
        const v = Math.max(0, Math.min(500, Math.round(Number(capInp.value) || 0)));
        patchSetting('ai', { ambientDailyCap: v });
      });
    }
    const promptFoldEl = sec.querySelector('[data-gps-prompt-fold]');
    if (promptFoldEl) {
      promptFoldEl.addEventListener('toggle', () => {
        promptFoldOpen = promptFoldEl.open;
      });
    }
    sec.querySelector('[data-gps-save-prompt]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = sec.querySelector('[data-gps-prompt]')?.value || '';
      patchSetting('ai', { customPrompt: val.trim() });
    });

    /* Tab 3: 提醒 */
    sec.querySelector('[data-gps-cross-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('remind', { crossSessionAlert: !crossOn });
    });
    sec.querySelectorAll('[data-gps-bgplan]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('remind', { bgPlanAlert: btn.getAttribute('data-gps-bgplan') || 'approval_and_plan' });
      });
    });
    sec.querySelectorAll('[data-gps-remind]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('remind', { approvalRemindSec: Number(btn.getAttribute('data-gps-remind') || 120) });
      });
    });
    sec.querySelector('[data-gps-static-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('remind', { staticFocusMode: !staticOn }, true);
    });
    sec.querySelector('[data-gps-scene-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('remind', { sceneAwareness: !sceneOn });
    });
    sec.querySelector('[data-gps-sound-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('remind', { soundEnabled: !soundOn });
    });
    sec.querySelector('[data-gps-alertsound-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('remind', { alertSound: !alertSoundOn });
    });
    sec.querySelectorAll('[data-gps-pomo]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('remind', { pomodoroMin: Number(btn.getAttribute('data-gps-pomo') || 45) });
      });
    });
    const whFoldEl = sec.querySelector('[data-gps-webhook-fold]');
    if (whFoldEl) {
      whFoldEl.addEventListener('toggle', () => {
        webhookFoldOpen = whFoldEl.open;
      });
    }
    sec.querySelectorAll('[data-gps-wh-tpl]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        webhookFoldOpen = true;
        const tplUrl = btn.getAttribute('data-gps-wh-tpl') || '';
        const inp = sec.querySelector('[data-gps-webhook-url]');
        if (inp) {
          inp.value = tplUrl;
          inp.focus();
        }
      });
    });
    sec.querySelector('[data-gps-save-webhook]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      webhookFoldOpen = true;
      const val = (sec.querySelector('[data-gps-webhook-url]')?.value || '').trim();
      const check = validateWebhookUrlInput(val);
      if (!check.ok) {
        webhookTestStatus = check.error;
        const st = sec.querySelector('[data-gps-webhook-status]');
        if (st) { st.style.display = ''; st.textContent = webhookTestStatus; }
        return;
      }
      webhookTestStatus = val ? '已保存 Webhook 地址' : '已清除 Webhook 地址';
      patchSetting('remind', { awayWebhookUrl: val });
    });
    sec.querySelector('[data-gps-test-webhook]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      webhookFoldOpen = true;
      const val = (sec.querySelector('[data-gps-webhook-url]')?.value || '').trim();
      const check = validateWebhookUrlInput(val);
      if (!val || !check.ok) {
        webhookTestStatus = check.error || '请先填写有效的 http(s):// Webhook URL';
        const st = sec.querySelector('[data-gps-webhook-status]');
        if (st) { st.style.display = ''; st.textContent = webhookTestStatus; }
        return;
      }
      webhookTesting = true;
      webhookTestStatus = '正在发送测试推送...';
      sendCmd({ type: 'webhookTest', url: val });
      const st = sec.querySelector('[data-gps-webhook-status]');
      if (st) { st.style.display = ''; st.textContent = webhookTestStatus; }
      const tbtn = sec.querySelector('[data-gps-test-webhook]');
      if (tbtn) { tbtn.disabled = true; tbtn.textContent = '发送中…'; }
    });
    sec.querySelector('[data-gps-wh-compact-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      webhookFoldOpen = true;
      patchSetting('remind', { webhookOnAutoCompact: !whAutoCompact });
    });
    sec.querySelector('[data-gps-wh-quota-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      webhookFoldOpen = true;
      patchSetting('remind', { webhookOnQuotaAlert: !whQuota });
    });

    /* Tab 4: 高级 */
    const foldEl = sec.querySelector('[data-gps-model-fold]');
    if (foldEl) {
      foldEl.addEventListener('toggle', () => {
        modelFoldOpen = foldEl.open;
      });
    }
    sec.querySelectorAll('[data-gps-proto]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        modelFoldOpen = true;
        const nextP = btn.getAttribute('data-gps-proto') === 'openai' ? 'openai' : 'gemini';
        if (currentState?.settings?.chatProvider) currentState.settings.chatProvider.protocol = nextP;
        sendCmd({ type: 'settings', patch: { chatProvider: { protocol: nextP } } });
        flashSaved(sec, 'advanced');
        ensureSettingsMounted();
      });
    });
    sec.querySelector('[data-gps-save-provider]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      modelFoldOpen = true;
      const baseUrl = sec.querySelector('[data-gps-baseurl]')?.value || '';
      const model = sec.querySelector('[data-gps-model]')?.value || '';
      const apiKey = sec.querySelector('[data-gps-apikey]')?.value || '';
      const patchCp = { protocol: proto, baseUrl, model };
      if (apiKey.trim()) patchCp.apiKey = apiKey.trim();
      sendCmd({ type: 'settings', patch: { chatProvider: patchCp } });
      const keyInp = sec.querySelector('[data-gps-apikey]');
      if (keyInp) keyInp.value = '';
      flashSaved(sec, 'advanced');
    });
    bindTwoStepDanger(sec.querySelector('[data-gps-clear-key]'), '清 Key', () => {
      modelFoldOpen = true;
      sendCmd({ type: 'settings', patch: { chatProvider: { clearApiKey: true } } });
      flashSaved(sec, 'advanced');
    });

    const reportFoldEl = sec.querySelector('[data-gps-report-fold]');
    if (reportFoldEl) {
      reportFoldEl.addEventListener('toggle', () => {
        reportFoldOpen = reportFoldEl.open;
      });
    }
    sec.querySelector('[data-gps-praise-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('advanced', { praiseMode: !pm });
    });
    sec.querySelector('[data-gps-subdlg-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('advanced', { subagentDialogue: !subDlgOn });
    });
    sec.querySelector('[data-gps-tok-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('advanced', { tokenReport: !trOn }, true);
    });
    sec.querySelector('[data-gps-compact-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('advanced', { compactNotify: !cmpOn });
    });
    const applyThreshold = (val) => {
      const clamped = Math.max(1, Math.min(50, Math.round(Number(val) || 5)));
      patchSetting('advanced', { quotaAlert: true, quotaThreshold: clamped });
      reEvaluateQuota();
    };
    sec.querySelectorAll('[data-gps-qth]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyThreshold(btn.getAttribute('data-gps-qth'));
      });
    });
    const qInput = sec.querySelector('[data-gps-qinput]');
    if (qInput) {
      qInput.addEventListener('change', (e) => {
        e.stopPropagation();
        applyThreshold(qInput.value);
      });
    }
    sec.querySelector('[data-gps-quota-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('advanced', { quotaAlert: !qaOn });
    });

    const dataFoldEl = sec.querySelector('[data-gps-data-fold]');
    if (dataFoldEl) {
      dataFoldEl.addEventListener('toggle', () => {
        dataFoldOpen = dataFoldEl.open;
      });
    }
    sec.querySelectorAll('[data-gps-del-fact]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const fid = btn.getAttribute('data-gps-del-fact');
        if (fid) {
          sendCmd({ type: 'deleteFact', id: fid });
          flashSaved(sec, 'advanced');
        }
      });
    });
    bindTwoStepDanger(sec.querySelector('[data-gps-clear-mem]'), '清空记忆', () => {
      dataFoldOpen = true;
      sendCmd({ type: 'clearMemory' });
      flashSaved(sec, 'advanced');
    });
    bindTwoStepDanger(sec.querySelector('[data-gps-clear-conv]'), '清空会话', () => {
      dataFoldOpen = true;
      sendCmd({ type: 'clearConversations' });
      flashSaved(sec, 'advanced');
    });

    return true;
  }

  function handleEvent(ev) {
    if (!ev || ev.type !== 'webhookTestResult') return false;
    webhookTesting = false;
    const prov = ev.provider ? String(ev.provider) : 'webhook';
    webhookTestStatus = ev.ok
      ? `测试成功 (${prov}${ev.status ? ` · HTTP ${ev.status}` : ''})`
      : `测试失败 (${prov}): ${ev.error || '未知错误'}`;
    const sec = document.getElementById(SETTINGS_SEC_ID);
    if (sec) {
      const st = sec.querySelector('[data-gps-webhook-status]');
      if (st) {
        st.style.display = '';
        st.textContent = webhookTestStatus;
      }
      const tbtn = sec.querySelector('[data-gps-test-webhook]');
      if (tbtn) {
        tbtn.disabled = false;
        tbtn.textContent = '测试推送';
      }
    }
    return true;
  }

  return { ensureSettingsMounted, handleEvent };
}
