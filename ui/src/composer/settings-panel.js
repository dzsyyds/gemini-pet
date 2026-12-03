import { SETTINGS_SEC_ID, findSettingsSectionMount } from './ag-adapter.js';
import { getSkinTokens, applySkinTokens } from '../skin-tokens.js';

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

export function createSettingsPanel({
  getState,
  sendCmd,
  getQuotaThreshold,
  getQuotaInfo,
  reEvaluateQuota,
  getManualPose,
  setManualPose,
  resetPetPosition,
  render,
}) {
  let lastSettingsSig = '';
  let modelFoldOpen = false;
  let reportFoldOpen = false;
  let lastSavedCard = '';
  let savedTimer = null;
  const armConfirmTimers = new Map();

  function applyThemeAndAccent(sec, panel, skinId) {
    const isLight = detectHostLightTheme(panel);
    sec.setAttribute('data-gps-theme', isLight ? 'light' : 'dark');
    applySkinTokens(sec, skinId, isLight);
    return isLight;
  }

  function flashSaved(sec, cardKey) {
    lastSavedCard = cardKey;
    const badge = sec.querySelector('[data-gps-saved="' + cardKey + '"]');
    if (badge) {
      badge.classList.add('show');
    }
    if (savedTimer) clearTimeout(savedTimer);
    savedTimer = setTimeout(() => {
      lastSavedCard = '';
      const b = document.getElementById(SETTINGS_SEC_ID)?.querySelector('[data-gps-saved="' + cardKey + '"]');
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

  function ensureSettingsMounted() {
    const found = findSettingsSectionMount();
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
    const isLightTheme = applyThemeAndAccent(sec, panel, sk);

    const activeEl = document.activeElement;
    if (activeEl && sec.contains(activeEl) && /^(INPUT|TEXTAREA|SELECT)$/i.test(activeEl.tagName)) {
      return true;
    }

    const st = currentState?.stats || {};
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
    const ambCd = cfg.ambientCooldown || 'normal';
    const ambCap = Number(cfg.ambientDailyCap ?? 80);
    const sceneOn = cfg.sceneAwareness !== false;
    const subDlgOn = cfg.subagentDialogue !== false;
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
      dm, pm, qa: qaOn, tr: trOn, cmp: cmpOn, stf: staticOn, lt: isLightTheme,
      at: atOn, ts: tsOn, pmo: pomo, sk,
      skins: availableSkins.map((x) => x.id + ':' + x.name),
      pp: ppOn, qth, qt: quotaInfo?.summaryText || '', dr: Boolean(cfg.desktopRunning),
      mp: getManualPose() || '', td: st.turnsDone || 0, wm: en.workMinutes || 0, hp: st.headpats || 0,
      tp: tonePreset, cp: customPrompt, ba: bubbleActivity, snd: soundOn,
      pr: proto, bu: cp.baseUrl || '', md: cp.model || '', ak: Boolean(cp.apiKeyConfigured),
      af: aff.label || '', fc: facts.map((f) => f.id + ':' + f.text),
      co: Boolean(currentState?.chatOnline), cs: crossOn, bp: bgPlan, as: alertSoundOn, rs: remindSec,
      am: ambOn, ac: ambCd, ap: ambCap, atd: ambToday, sc: sceneOn, sd: subDlgOn, pc: pendingCnt,
    });
    if (sig === lastSettingsSig && sec.childElementCount > 0) return true;
    lastSettingsSig = sig;

    const skinCardsHtml = availableSkins.map((item) => {
      const sw = getSkinTokens(item.id, isLightTheme).accent;
      return '<button type="button" class="gps-skin-card ' + (sk === item.id ? 'active' : '') + '" data-gps-skin="' + esc(item.id) + '" title="' + esc(item.description || item.name) + '">' +
        '<span class="gps-skin-swatch" style="background:' + esc(sw) + '"></span>' +
        '<span>' + esc(item.name || item.id) + '</span>' +
      '</button>';
    }).join('');

    const toneBtnsHtml = tonePresets.map((t) => (
      '<button type="button" class="gps-btn ' + (t.id === tonePreset ? 'active' : '') + '" data-gps-tone-btn="' + esc(t.id) + '" title="' + esc(t.desc || t.label) + '">' + esc(t.label) + '</button>'
    )).join('');

    const factsHtml = facts.length
      ? facts.map((f) => (
          '<span class="gps-fact-chip">' + esc(f.text || f) + '<button type="button" class="gps-fact-del" data-gps-del-fact="' + esc(f.id || '') + '" title="忘掉这条记忆">×</button></span>'
        )).join('')
      : '<span class="gps-desc">暂无长期记忆，聊天或日常陪伴中会自动记住个人习惯</span>';

    const dmLabel = dm === 'both' ? '双开运行' : dm === 'desktop' ? '仅桌面' : '仅内置';
    const desktopBadge = cfg.desktopRunning ? '桌面在线' : dmLabel;

    sec.innerHTML =
      '<div class="gps-banner">' +
        '<div class="gps-banner-title"><span class="gps-dot"></span><span>Gemini 娘桌宠</span></div>' +
        '<div class="gps-meta">今日 ' + (st.turnsDone || 0) + ' 轮 · 专注 ' + (en.workMinutes || 0) + 'm · 摸头 ' + (st.headpats || 0) + (aff.label ? ' · ' + esc(aff.label) : '') + (quotaInfo ? ' · ' + esc(quotaInfo.summaryText) : '') + '</div>' +
      '</div>' +

      /* Card 1: 外观与伴侣形象 */
      '<div class="gps-card">' +
        '<div class="gps-card-head">' +
          '<div class="gps-card-title"><span class="gps-dot"></span><span>外观与伴侣形象</span></div>' +
          '<div class="gps-card-right">' +
            '<span class="gps-saved ' + (lastSavedCard === 'appearance' ? 'show' : '') + '" data-gps-saved="appearance">已保存</span>' +
            '<span class="gps-status-pill is-accent">' + esc(desktopBadge) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-col">' +
            '<div><div class="gps-label">角色换装皮肤</div><div class="gps-desc">切换皮肤实时同步主题点缀色，支持热插拔 skins 目录</div></div>' +
            '<div class="gps-skin-grid">' + skinCardsHtml + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">显示模式</div><div class="gps-desc">选择输入框边沿内置、Windows 桌面悬浮宠或双开</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (dm === 'in_app' ? 'active' : '') + '" data-gps-mode="in_app">仅内置</button>' +
            '<button type="button" class="gps-btn ' + (dm === 'desktop' ? 'active' : '') + '" data-gps-mode="desktop">仅桌面</button>' +
            '<button type="button" class="gps-btn ' + (dm === 'both' ? 'active' : '') + '" data-gps-mode="both">双开</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">输入框小宠姿态</div><div class="gps-desc">支持按住拖拽、右键切换趴着与双击摸头</div></div>' +
          '<div class="gps-inline">' +
            '<div class="gps-seg">' +
              '<button type="button" class="gps-btn ' + (getManualPose() === '' ? 'active' : '') + '" data-gps-pose="stand">站立</button>' +
              '<button type="button" class="gps-btn ' + (getManualPose() === 'loaf' ? 'active' : '') + '" data-gps-pose="loaf">托腮趴着</button>' +
            '</div>' +
            '<button type="button" class="gps-ghost-btn" data-gps-reset="1">归位</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">专注静态模式</div><div class="gps-desc">一键暂停随机小动作冒泡与自主散步巡逻，仅保留真实 AI 与审批提醒</div></div>' +
          toggleBtnHtml('data-gps-static-toggle', staticOn, '专注静态模式') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">像素小伙伴挂件</div><div class="gps-desc">在输入框上沿显示像素小猫、橙色小怪与仙人掌小盆栽</div></div>' +
          toggleBtnHtml('data-gps-props-toggle', ppOn, '像素小伙伴挂件') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">桌面磁吸与敲码同步</div><div class="gps-desc">桌面宠自动贴合活跃窗口上沿并随打字节奏摆动</div></div>' +
          '<div class="gps-toggle-pair">' +
            '<span class="gps-toggle-item"><span>磁吸</span>' + toggleBtnHtml('data-gps-attach-toggle', atOn, '桌面窗口磁吸') + '</span>' +
            '<span class="gps-toggle-item"><span>敲码</span>' + toggleBtnHtml('data-gps-typing-toggle', tsOn, '敲码节奏同步') + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* Card 2: 零输入伴随式 AI 与人设 */
      '<div class="gps-card">' +
        '<div class="gps-card-head">' +
          '<div class="gps-card-title"><span class="gps-dot"></span><span>零输入伴随式 AI 与人设</span></div>' +
          '<div class="gps-card-right">' +
            '<span class="gps-saved ' + (lastSavedCard === 'ai' ? 'show' : '') + '" data-gps-saved="ai">已保存</span>' +
            '<span class="gps-status-pill ' + (currentState?.chatOnline ? 'is-accent' : '') + '">' + (currentState?.chatOnline ? ('已就绪 · ' + ambToday + '/' + (ambCap === 0 ? '∞' : ambCap)) : '离线模式') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">零输入伴随式真 AI</div><div class="gps-desc">点击桌宠、报错连击或长任务收工时主动自然搭话，附一键接茬胶囊</div></div>' +
          toggleBtnHtml('data-gps-amb-toggle', ambOn, '零输入伴随式真 AI') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">气泡活跃度</div><div class="gps-desc">控制日常零消耗本地冒泡闲聊频率</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'quiet' ? 'active' : '') + '" data-gps-activity="quiet">安静</button>' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'normal' ? 'active' : '') + '" data-gps-activity="normal">适中</button>' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'lively' ? 'active' : '') + '" data-gps-activity="lively">活泼</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-col">' +
            '<div><div class="gps-label">人设语气预设</div><div class="gps-desc">切换对话与伴随旁白的口吻风格</div></div>' +
            '<div class="gps-seg gps-tone-grid">' + toneBtnsHtml + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-dual">' +
            '<div class="gps-dual-cell">' +
              '<div><div class="gps-label">主动冷却</div><div class="gps-desc">拐点最小间隔</div></div>' +
              '<div class="gps-seg">' +
                '<button type="button" class="gps-btn ' + (ambCd === 'quiet' ? 'active' : '') + '" data-gps-ambcd="quiet">6m</button>' +
                '<button type="button" class="gps-btn ' + (ambCd === 'normal' ? 'active' : '') + '" data-gps-ambcd="normal">3m</button>' +
                '<button type="button" class="gps-btn ' + (ambCd === 'lively' ? 'active' : '') + '" data-gps-ambcd="lively">1.5m</button>' +
              '</div>' +
            '</div>' +
            '<div class="gps-dual-cell">' +
              '<div><div class="gps-label">每日上限</div><div class="gps-desc">0 为不限次</div></div>' +
              '<div class="gps-inline">' +
                '<input type="number" class="gps-num" min="0" max="500" value="' + ambCap + '" data-gps-ambcap-input="1" title="每日主动 AI 调用上限 (0=不限)" />' +
                '<span class="gps-unit">次/天</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-col">' +
            '<div class="gps-inline" style="justify-content:space-between">' +
              '<div><div class="gps-label">自定义人设补充</div><div class="gps-desc">追加称呼或偏好（最多 600 字，自动去 AI 客服腔）</div></div>' +
              '<button type="button" class="gps-ghost-btn is-primary" data-gps-save-prompt="1">保存人设</button>' +
            '</div>' +
            '<textarea class="gps-textarea" data-gps-prompt="1" placeholder="例如：叫我阿哲，我是全栈工程师，喜欢简短吐槽风格...">' + esc(customPrompt) + '</textarea>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<details class="gps-subfold" data-gps-model-fold="1"' + (modelFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span>模型与 API Key 配置（' + esc(proto === 'openai' ? 'OpenAI / Ollama' : 'Gemini') + ' · ' + esc(cp.model || 'gemini-flash-lite-latest') + '）</span>' +
              '<span class="gps-desc" style="margin:0">' + (cp.apiKeyConfigured ? 'Key 已安全配置' : '展开配置') + '</span>' +
            '</summary>' +
            '<div class="gps-subfold-body">' +
              '<div class="gps-inline" style="justify-content:space-between">' +
                '<span class="gps-desc" style="margin:0">支持 Gemini 官方流式接口（自动走系统代理）或 OpenAI / 本地 Ollama</span>' +
                '<div class="gps-seg">' +
                  '<button type="button" class="gps-btn ' + (proto === 'gemini' ? 'active' : '') + '" data-gps-proto="gemini">Gemini</button>' +
                  '<button type="button" class="gps-btn ' + (proto === 'openai' ? 'active' : '') + '" data-gps-proto="openai">OpenAI / Ollama</button>' +
                '</div>' +
              '</div>' +
              '<div class="gps-inline">' +
                '<input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="' + (proto === 'openai' ? 'Base URL (如 http://127.0.0.1:11434/v1)' : '官方默认留空') + '" value="' + esc(cp.baseUrl || '') + '" />' +
                '<input class="gps-input" style="width:155px" data-gps-model="1" placeholder="Model 名称" value="' + esc(cp.model || 'gemini-flash-lite-latest') + '" />' +
                '<input class="gps-input" type="password" style="width:150px" data-gps-apikey="1" placeholder="' + (cp.apiKeyConfigured ? '已配置 Key (留空保留)' : 'API Key / 留空用环境变量') + '" value="" />' +
                '<button type="button" class="gps-ghost-btn is-primary" data-gps-save-provider="1">应用</button>' +
                '<button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-key="1">清 Key</button>' +
              '</div>' +
            '</div>' +
          '</details>' +
        '</div>' +
      '</div>' +

      /* Card 3: 跨对话与审批提醒 */
      '<div class="gps-card">' +
        '<div class="gps-card-head">' +
          '<div class="gps-card-title"><span class="gps-dot"></span><span>跨对话与审批提醒</span></div>' +
          '<div class="gps-card-right">' +
            '<span class="gps-saved ' + (lastSavedCard === 'approval' ? 'show' : '') + '" data-gps-saved="approval">已保存</span>' +
            '<span class="gps-status-pill">' + (pendingCnt > 0 ? ('待处理 ' + pendingCnt) : '已挂载在线') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">跨对话 / 多窗口待确认提醒</div><div class="gps-desc">后台窗口或标签页卡在 Allow/Reject 时在桌宠顶部堆叠卡片提示</div></div>' +
          toggleBtnHtml('data-gps-cross-toggle', crossOn, '跨对话待确认提醒') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">后台方案与完成提醒策略</div><div class="gps-desc">控制审批之外是否同时提醒方案待拍板与后台轮次完结</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (bgPlan === 'approval_only' ? 'active' : '') + '" data-gps-bgplan="approval_only">仅审批</button>' +
            '<button type="button" class="gps-btn ' + (bgPlan === 'approval_and_plan' ? 'active' : '') + '" data-gps-bgplan="approval_and_plan">审批+方案</button>' +
            '<button type="button" class="gps-btn ' + (bgPlan === 'all' ? 'active' : '') + '" data-gps-bgplan="all">全开</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">审批二次轻催间隔</div><div class="gps-desc">长时间未审批时再次轻提示的间隔</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (remindSec === 0 ? 'active' : '') + '" data-gps-remind="0">不重催</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 60 ? 'active' : '') + '" data-gps-remind="60">60s</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 120 ? 'active' : '') + '" data-gps-remind="120">120s</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 300 ? 'active' : '') + '" data-gps-remind="300">300s</button>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<details class="gps-subfold" data-gps-report-fold="1"' + (reportFoldOpen ? ' open' : '') + '>' +
            '<summary>' +
              '<span>状态播报与额度预警（夸夸 · Token · 自动压缩 · 低额度）</span>' +
              '<span class="gps-desc" style="margin:0">' + (qaOn ? ('低额度<' + qth + '%') : '预警已关') + '</span>' +
            '</summary>' +
            '<div class="gps-subfold-body">' +
              '<div class="gps-row" style="border-top:none;padding-top:2px">' +
                '<div class="gps-row-info"><div class="gps-label">子代理夸夸与双簧演出</div><div class="gps-desc">子代理完成交接时摸头夸奖并在小分身头顶演出短对白</div></div>' +
                '<div class="gps-toggle-pair">' +
                  '<span class="gps-toggle-item"><span>夸夸</span>' + toggleBtnHtml('data-gps-praise-toggle', pm, '子代理夸夸') + '</span>' +
                  '<span class="gps-toggle-item"><span>双簧</span>' + toggleBtnHtml('data-gps-subdlg-toggle', subDlgOn, '多分身双簧') + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="gps-row">' +
                '<div class="gps-row-info"><div class="gps-label">每次运行汇报 Token</div><div class="gps-desc">每轮执行结束时展示新输入/输出/缓存命中消耗统计</div></div>' +
                toggleBtnHtml('data-gps-tok-toggle', trOn, '汇报 Token') +
              '</div>' +
              '<div class="gps-row">' +
                '<div class="gps-row-info"><div class="gps-label">自动压缩桌宠播报</div><div class="gps-desc">检测到 Antimetro / 上下文自动压缩时展示轻量提示与瘦身动作，关闭则仅留痕面板</div></div>' +
                toggleBtnHtml('data-gps-compact-toggle', cmpOn, '自动压缩桌宠播报') +
              '</div>' +
              '<div class="gps-row">' +
                '<div class="gps-row-info"><div class="gps-label">低额度预警</div><div class="gps-desc">' + (qaOn ? ('模型 5h 或周额度低于 ' + qth + '% 时提醒') : '已关闭低额度提醒') + '</div></div>' +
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
      '</div>' +

      /* Card 4: 声音与防打扰偏好 */
      '<div class="gps-card">' +
        '<div class="gps-card-head">' +
          '<div class="gps-card-title"><span class="gps-dot"></span><span>声音与防打扰偏好</span></div>' +
          '<div class="gps-card-right">' +
            '<span class="gps-saved ' + (lastSavedCard === 'sound' ? 'show' : '') + '" data-gps-saved="sound">已保存</span>' +
            '<span class="gps-status-pill">' + (soundOn ? '音效开' : '已静音') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">Web Audio 合成轻音效</div><div class="gps-desc">摸头呼噜、弹性落点、回复完成等零素材轻提示音</div></div>' +
          toggleBtnHtml('data-gps-sound-toggle', soundOn, '合成轻音效') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">待确认卡片提醒音</div><div class="gps-desc">后台审批卡片浮出或二次轻催时播放轻提示音</div></div>' +
          toggleBtnHtml('data-gps-alertsound-toggle', alertSoundOn, '待确认提醒音') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">前台场景感知与游戏静默</div><div class="gps-desc">全屏游戏黑名单（如 cs2.exe）自动隐身休眠；退出游戏/AFK回归自然搭话，不传 URL 隐私</div></div>' +
          toggleBtnHtml('data-gps-scene-toggle', sceneOn, '前台场景感知') +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-row-info"><div class="gps-label">久坐喝水番茄钟</div><div class="gps-desc">连续专注达设定时长后端出奶茶提醒休息</div></div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (pomo === 0 ? 'active' : '') + '" data-gps-pomo="0">关闭</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 30 ? 'active' : '') + '" data-gps-pomo="30">30m</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 45 ? 'active' : '') + '" data-gps-pomo="45">45m</button>' +
            '<button type="button" class="gps-btn ' + (pomo === 60 ? 'active' : '') + '" data-gps-pomo="60">60m</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* Card 5: 记忆与会话数据 */
      '<div class="gps-card">' +
        '<div class="gps-card-head">' +
          '<div class="gps-card-title"><span class="gps-dot"></span><span>记忆与会话数据</span></div>' +
          '<div class="gps-card-right">' +
            '<span class="gps-saved ' + (lastSavedCard === 'data' ? 'show' : '') + '" data-gps-saved="data">已保存</span>' +
            '<span class="gps-status-pill">' + facts.length + '/30 条记忆</span>' +
          '</div>' +
        '</div>' +
        '<div class="gps-row">' +
          '<div class="gps-col">' +
            '<div class="gps-inline" style="justify-content:space-between">' +
              '<div><div class="gps-label">长期事实记忆与本地会话</div><div class="gps-desc">全部数据仅存于本机；点击标签可单条遗忘，清空按钮需二次点击确认</div></div>' +
              '<div class="gps-inline">' +
                '<button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-mem="1">清空记忆</button>' +
                '<button type="button" class="gps-ghost-btn gps-danger" data-gps-clear-conv="1">清空会话</button>' +
              '</div>' +
            '</div>' +
            '<div class="gps-facts">' + factsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    /* Event bindings */
    const patchSetting = (cardKey, patch, rerenderPet = false) => {
      if (currentState?.settings) Object.assign(currentState.settings, patch);
      sendCmd({ type: 'settings', patch });
      flashSaved(sec, cardKey);
      ensureSettingsMounted();
      if (rerenderPet) render(true);
    };

    sec.querySelectorAll('[data-gps-skin]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextSkin = btn.getAttribute('data-gps-skin') || 'default';
        applyThemeAndAccent(sec, panel, nextSkin);
        patchSetting('appearance', { skin: nextSkin }, true);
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
    sec.querySelector('[data-gps-static-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('appearance', { staticFocusMode: !staticOn }, true);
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
      patchSetting('appearance', { typingSync: !tsOn });
    });

    /* Card 2 */
    sec.querySelector('[data-gps-amb-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('ai', { ambientAiEnabled: !ambOn });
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
        patchSetting('ai', { tonePreset: btn.getAttribute('data-gps-tone-btn') || 'catgirl' });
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
    sec.querySelector('[data-gps-save-prompt]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = sec.querySelector('[data-gps-prompt]')?.value || '';
      patchSetting('ai', { customPrompt: val.trim() });
    });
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
        flashSaved(sec, 'ai');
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
      flashSaved(sec, 'ai');
    });
    bindTwoStepDanger(sec.querySelector('[data-gps-clear-key]'), '清 Key', () => {
      modelFoldOpen = true;
      sendCmd({ type: 'settings', patch: { chatProvider: { clearApiKey: true } } });
      flashSaved(sec, 'ai');
    });

    /* Card 3 */
    const reportFoldEl = sec.querySelector('[data-gps-report-fold]');
    if (reportFoldEl) {
      reportFoldEl.addEventListener('toggle', () => {
        reportFoldOpen = reportFoldEl.open;
      });
    }
    sec.querySelector('[data-gps-cross-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('approval', { crossSessionAlert: !crossOn });
    });
    sec.querySelectorAll('[data-gps-bgplan]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('approval', { bgPlanAlert: btn.getAttribute('data-gps-bgplan') || 'approval_and_plan' });
      });
    });
    sec.querySelectorAll('[data-gps-remind]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('approval', { approvalRemindSec: Number(btn.getAttribute('data-gps-remind') || 120) });
      });
    });
    sec.querySelector('[data-gps-praise-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('approval', { praiseMode: !pm });
    });
    sec.querySelector('[data-gps-subdlg-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('approval', { subagentDialogue: !subDlgOn });
    });
    sec.querySelector('[data-gps-tok-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('approval', { tokenReport: !trOn }, true);
    });
    sec.querySelector('[data-gps-compact-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('approval', { compactNotify: !cmpOn });
    });
    const applyThreshold = (val) => {
      const clamped = Math.max(1, Math.min(50, Math.round(Number(val) || 5)));
      patchSetting('approval', { quotaAlert: true, quotaThreshold: clamped });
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
      patchSetting('approval', { quotaAlert: !qaOn });
    });

    /* Card 4 */
    sec.querySelector('[data-gps-sound-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('sound', { soundEnabled: !soundOn });
    });
    sec.querySelector('[data-gps-alertsound-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('sound', { alertSound: !alertSoundOn });
    });
    sec.querySelector('[data-gps-scene-toggle]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      patchSetting('sound', { sceneAwareness: !sceneOn });
    });
    sec.querySelectorAll('[data-gps-pomo]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        patchSetting('sound', { pomodoroMin: Number(btn.getAttribute('data-gps-pomo') || 45) });
      });
    });

    /* Card 5 */
    sec.querySelectorAll('[data-gps-del-fact]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const fid = btn.getAttribute('data-gps-del-fact');
        if (fid) {
          sendCmd({ type: 'deleteFact', id: fid });
          flashSaved(sec, 'data');
        }
      });
    });
    bindTwoStepDanger(sec.querySelector('[data-gps-clear-mem]'), '清空记忆', () => {
      sendCmd({ type: 'clearMemory' });
      flashSaved(sec, 'data');
    });
    bindTwoStepDanger(sec.querySelector('[data-gps-clear-conv]'), '清空会话', () => {
      sendCmd({ type: 'clearConversations' });
      flashSaved(sec, 'data');
    });

    return true;
  }

  return { ensureSettingsMounted };
}
