import { SETTINGS_SEC_ID, findSettingsSectionMount } from './ag-adapter.js';

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

    const activeEl = document.activeElement;
    if (activeEl && sec.contains(activeEl) && /^(INPUT|TEXTAREA|SELECT)$/i.test(activeEl.tagName)) {
      return true;
    }

    const currentState = getState();
    const cfg = currentState?.settings || {};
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
    const atOn = cfg.desktopAttach !== false;
    const tsOn = cfg.typingSync !== false;
    const pomo = Number(cfg.pomodoroMin ?? 45);
    const sk = cfg.skin || 'default';
    const ppOn = cfg.pixelProps !== false;
    const quotaInfo = getQuotaInfo();

    const availableSkins = Array.isArray(currentState?.availableSkins) && currentState.availableSkins.length
      ? currentState.availableSkins
      : [
          { id: 'default', name: '星光原版' },
          { id: 'sakura', name: '樱花粉恋' },
          { id: 'cyber', name: '赛博冰蓝' },
          { id: 'moonlight', name: '月光银白' },
        ];

    const sig = JSON.stringify({
      dm: cfg.displayMode || 'both',
      pm: Boolean(cfg.praiseMode),
      qa: cfg.quotaAlert !== false,
      tr: trOn,
      at: atOn,
      ts: tsOn,
      pmo: pomo,
      sk,
      skins: availableSkins.map((x) => x.id + ':' + x.name),
      pp: ppOn,
      qth,
      qt: quotaInfo?.summaryText || '',
      dr: Boolean(cfg.desktopRunning),
      mp: getManualPose() || '',
      td: st.turnsDone || 0,
      wm: en.workMinutes || 0,
      hp: st.headpats || 0,
      tp: tonePreset,
      cp: customPrompt,
      ba: bubbleActivity,
      snd: soundOn,
      pr: proto,
      bu: cp.baseUrl || '',
      md: cp.model || '',
      ak: Boolean(cp.apiKeyConfigured),
      af: aff.label || '',
      fc: facts.map((f) => f.id + ':' + f.text),
      co: Boolean(currentState?.chatOnline),
      cs: crossOn,
      bp: bgPlan,
      as: alertSoundOn,
      rs: remindSec,
      am: ambOn,
      ac: ambCd,
      ap: ambCap,
      atd: ambToday,
      sc: sceneOn,
      sd: subDlgOn,
    });
    if (sig === lastSettingsSig && sec.childElementCount > 0) return true;
    lastSettingsSig = sig;

    const dm = cfg.displayMode || 'both';
    const pm = cfg.praiseMode !== false;
    const qaOn = cfg.quotaAlert !== false;

    const skinsBtnsHtml = availableSkins.map((item) => (
      '<button type="button" class="gps-btn ' + (sk === item.id ? 'active' : '') + '" data-gps-skin="' + esc(item.id) + '" title="' + esc(item.description || item.name) + '">' + esc(item.name || item.id) + '</button>'
    )).join('');

    const toneOptionsHtml = tonePresets.map((t) => (
      '<option value="' + esc(t.id) + '" ' + (t.id === tonePreset ? 'selected' : '') + '>' + esc(t.label) + '</option>'
    )).join('');

    const factsHtml = facts.length
      ? facts.map((f) => (
          '<span class="gps-fact-chip">' + esc(f.text || f) + '<button type="button" class="gps-fact-del" data-gps-del-fact="' + esc(f.id || '') + '" title="忘掉这条记忆">×</button></span>'
        )).join('')
      : '<span class="gps-desc">暂无长期记忆，在聊天中提及偏好即可自动记住~</span>';

    sec.innerHTML =
      '<div class="gps-head">' +
        '<div class="gps-title">✦ Gemini 娘桌宠</div>' +
        '<div class="gps-meta">今日 ' + (st.turnsDone || 0) + ' 轮 · 专注 ' + (en.workMinutes || 0) + 'm · 摸头 ' + (st.headpats || 0) + (aff.label ? ' · ♥ ' + esc(aff.label) : '') + (quotaInfo ? ' · ' + esc(quotaInfo.summaryText) : '') + '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">显示模式</div><div class="gps-desc">切换输入框边沿内置、Windows 桌面悬浮宠或双开</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (dm === 'in_app' ? 'active' : '') + '" data-gps-mode="in_app">仅内置</button>' +
          '<button type="button" class="gps-btn ' + (dm === 'desktop' ? 'active' : '') + '" data-gps-mode="desktop">仅桌面</button>' +
          '<button type="button" class="gps-btn ' + (dm === 'both' ? 'active' : '') + '" data-gps-mode="both">双开</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">子代理夸夸台词</div><div class="gps-desc">子代理完成任务时以协调者口吻摸头夸奖</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (pm ? 'active' : '') + '" data-gps-praise="1">开启</button>' +
          '<button type="button" class="gps-btn ' + (!pm ? 'active' : '') + '" data-gps-praise="0">关闭</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">每次运行汇报 Token</div><div class="gps-desc">每轮执行结束时展示新输入/输出/缓存命中消耗统计</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (trOn ? 'active' : '') + '" data-gps-tok="1">开启</button>' +
          '<button type="button" class="gps-btn ' + (!trOn ? 'active' : '') + '" data-gps-tok="0">关闭</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">低额度预警</div><div class="gps-desc">' + (qaOn ? ('当前模型 5h 或周额度低于 ' + qth + '% 时变疲惫贴图提醒') : '已关闭低额度提醒') + '</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (qaOn && qth === 5 ? 'active' : '') + '" data-gps-qth="5">5%</button>' +
          '<button type="button" class="gps-btn ' + (qaOn && qth === 10 ? 'active' : '') + '" data-gps-qth="10">10%</button>' +
          '<button type="button" class="gps-btn ' + (qaOn && qth === 20 ? 'active' : '') + '" data-gps-qth="20">20%</button>' +
          '<button type="button" class="gps-btn ' + (qaOn && qth === 30 ? 'active' : '') + '" data-gps-qth="30">30%</button>' +
          '<input type="number" class="gps-num" min="1" max="50" value="' + qth + '" title="自定义阈值 (1-50%)" data-gps-qinput="1" />' +
          '<span class="gps-unit">%</span>' +
          '<button type="button" class="gps-btn ' + (!qaOn ? 'active' : '') + '" data-gps-quota="0">关闭</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">输入框内置小宠</div><div class="gps-desc">支持按住拖拽（松手自然下落）、右键切趴着、双击摸头</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (getManualPose() === '' ? 'active' : '') + '" data-gps-pose="stand">站立</button>' +
          '<button type="button" class="gps-btn ' + (getManualPose() === 'loaf' ? 'active' : '') + '" data-gps-pose="loaf">托腮趴着</button>' +
          '<button type="button" class="gps-btn" data-gps-reset="1">归位</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">桌面窗口磁吸 & 敲码同步</div><div class="gps-desc">桌面宠自动趴在活跃窗口上沿、并随打字节奏摆动</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (atOn ? 'active' : '') + '" data-gps-attach="1">磁吸开</button>' +
          '<button type="button" class="gps-btn ' + (!atOn ? 'active' : '') + '" data-gps-attach="0">磁吸关</button>' +
          '<button type="button" class="gps-btn ' + (tsOn ? 'active' : '') + '" data-gps-typing="1">敲码开</button>' +
          '<button type="button" class="gps-btn ' + (!tsOn ? 'active' : '') + '" data-gps-typing="0">敲码关</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">久坐喝水番茄钟</div><div class="gps-desc">连续专注达设定时长后端出奶茶提醒休息</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (pomo === 0 ? 'active' : '') + '" data-gps-pomo="0">关闭</button>' +
          '<button type="button" class="gps-btn ' + (pomo === 30 ? 'active' : '') + '" data-gps-pomo="30">30m</button>' +
          '<button type="button" class="gps-btn ' + (pomo === 45 ? 'active' : '') + '" data-gps-pomo="45">45m</button>' +
          '<button type="button" class="gps-btn ' + (pomo === 60 ? 'active' : '') + '" data-gps-pomo="60">60m</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">角色换装皮肤</div><div class="gps-desc">支持热插拔 skins 目录，缺帧自动回退默认素材</div></div>' +
        '<div class="gps-seg">' + skinsBtnsHtml + '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">像素小伙伴挂件</div><div class="gps-desc">在输入框上沿显示像素小猫、橙色小怪与仙人掌小盆栽</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (ppOn ? 'active' : '') + '" data-gps-props="1">开启</button>' +
          '<button type="button" class="gps-btn ' + (!ppOn ? 'active' : '') + '" data-gps-props="0">隐藏</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">AI 对话性格与声音</div><div class="gps-desc">控制陪伴台词语气、冒泡频率与 Web Audio 合成轻音效</div></div>' +
        '<div class="gps-inline">' +
          '<select class="gps-select" data-gps-tone="1">' + toneOptionsHtml + '</select>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'quiet' ? 'active' : '') + '" data-gps-activity="quiet">安静</button>' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'normal' ? 'active' : '') + '" data-gps-activity="normal">正常</button>' +
            '<button type="button" class="gps-btn ' + (bubbleActivity === 'lively' ? 'active' : '') + '" data-gps-activity="lively">活泼</button>' +
          '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (soundOn ? 'active' : '') + '" data-gps-sound="1">音效开</button>' +
            '<button type="button" class="gps-btn ' + (!soundOn ? 'active' : '') + '" data-gps-sound="0">静音</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div class="gps-col">' +
          '<div class="gps-inline" style="justify-content:space-between">' +
            '<div><div class="gps-label">自定义人设补充</div><div class="gps-desc">追加个人偏好（最多 600 字，自动防 AI 客服腔）</div></div>' +
            '<button type="button" class="gps-btn active" data-gps-save-prompt="1">保存人设</button>' +
          '</div>' +
          '<textarea class="gps-textarea" data-gps-prompt="1" placeholder="例如：叫我阿哲，我是全栈工程师，喜欢简短吐槽风格...">' + esc(customPrompt) + '</textarea>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div class="gps-col">' +
          '<div class="gps-inline" style="justify-content:space-between">' +
            '<div><div class="gps-label">流式对话模型配置（' + (currentState?.chatOnline ? '已就绪' : '离线模式') + '）</div><div class="gps-desc">支持 Gemini 官方流式接口或 OpenAI 兼容端点 / 本地 Ollama</div></div>' +
            '<div class="gps-seg">' +
              '<button type="button" class="gps-btn ' + (proto === 'gemini' ? 'active' : '') + '" data-gps-proto="gemini">Gemini</button>' +
              '<button type="button" class="gps-btn ' + (proto === 'openai' ? 'active' : '') + '" data-gps-proto="openai">OpenAI / Ollama</button>' +
            '</div>' +
          '</div>' +
          '<div class="gps-inline">' +
            '<input class="gps-input" style="flex:1;min-width:140px" data-gps-baseurl="1" placeholder="' + (proto === 'openai' ? 'Base URL (如 http://127.0.0.1:11434/v1)' : '官方默认留空') + '" value="' + esc(cp.baseUrl || '') + '" />' +
            '<input class="gps-input" style="width:135px" data-gps-model="1" placeholder="Model 名称" value="' + esc(cp.model || 'gemini-flash-lite-latest') + '" />' +
            '<input class="gps-input" type="password" style="width:145px" data-gps-apikey="1" placeholder="' + (cp.apiKeyConfigured ? '已配置 Key (留空保留)' : 'API Key / 留空用环境变量') + '" value="" />' +
            '<button type="button" class="gps-btn active" data-gps-save-provider="1">应用</button>' +
            '<button type="button" class="gps-btn gps-danger" data-gps-clear-key="1">清 Key</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div class="gps-col">' +
          '<div class="gps-inline" style="justify-content:space-between">' +
            '<div><div class="gps-label">长期事实记忆（' + facts.length + '/30）与历史会话</div><div class="gps-desc">自动记住个人习惯，支持逐条遗忘或一键清空</div></div>' +
            '<div class="gps-inline">' +
              '<button type="button" class="gps-btn gps-danger" data-gps-clear-mem="1">清空记忆</button>' +
              '<button type="button" class="gps-btn gps-danger" data-gps-clear-conv="1">清空会话</button>' +
            '</div>' +
          '</div>' +
          '<div class="gps-facts">' + factsHtml + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">跨对话 / 多窗口待确认提醒</div><div class="gps-desc">后台工作区或标签页卡在 Allow/Reject 或方案待拍板时顶部堆叠提示</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (crossOn ? 'active' : '') + '" data-gps-cross="1">开启</button>' +
          '<button type="button" class="gps-btn ' + (!crossOn ? 'active' : '') + '" data-gps-cross="0">关闭</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">后台方案与完成提醒策略</div><div class="gps-desc">控制审批之外是否同时提醒方案审阅与后台轮次完结</div></div>' +
        '<div class="gps-seg">' +
          '<button type="button" class="gps-btn ' + (bgPlan === 'approval_only' ? 'active' : '') + '" data-gps-bgplan="approval_only">仅审批</button>' +
          '<button type="button" class="gps-btn ' + (bgPlan === 'approval_and_plan' ? 'active' : '') + '" data-gps-bgplan="approval_and_plan">审批+方案</button>' +
          '<button type="button" class="gps-btn ' + (bgPlan === 'all' ? 'active' : '') + '" data-gps-bgplan="all">全开</button>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">待确认提醒音 & 二次轻催</div><div class="gps-desc">新卡浮出轻提示音及长时间未审批的二次轻催间隔</div></div>' +
        '<div class="gps-inline">' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (alertSoundOn ? 'active' : '') + '" data-gps-alertsound="1">提醒音开</button>' +
            '<button type="button" class="gps-btn ' + (!alertSoundOn ? 'active' : '') + '" data-gps-alertsound="0">静音</button>' +
          '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (remindSec === 0 ? 'active' : '') + '" data-gps-remind="0">不重催</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 60 ? 'active' : '') + '" data-gps-remind="60">60s</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 120 ? 'active' : '') + '" data-gps-remind="120">120s</button>' +
            '<button type="button" class="gps-btn ' + (remindSec === 300 ? 'active' : '') + '" data-gps-remind="300">300s</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">零输入伴随式 AI（今日 ' + ambToday + '/' + (ambCap === 0 ? '∞' : ambCap) + '）</div><div class="gps-desc">只在报错连击/长任务收工/回归桌面等拐点主动搭话，附可点可不点接茬胶囊</div></div>' +
        '<div class="gps-inline">' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (ambOn ? 'active' : '') + '" data-gps-amb="1">开启</button>' +
            '<button type="button" class="gps-btn ' + (!ambOn ? 'active' : '') + '" data-gps-amb="0">关闭</button>' +
          '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (ambCd === 'quiet' ? 'active' : '') + '" data-gps-ambcd="quiet">6m</button>' +
            '<button type="button" class="gps-btn ' + (ambCd === 'normal' ? 'active' : '') + '" data-gps-ambcd="normal">3m</button>' +
            '<button type="button" class="gps-btn ' + (ambCd === 'lively' ? 'active' : '') + '" data-gps-ambcd="lively">1.5m</button>' +
          '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (ambCap === 20 ? 'active' : '') + '" data-gps-ambcap="20">20/天</button>' +
            '<button type="button" class="gps-btn ' + (ambCap === 40 ? 'active' : '') + '" data-gps-ambcap="40">40/天</button>' +
            '<button type="button" class="gps-btn ' + (ambCap === 80 ? 'active' : '') + '" data-gps-ambcap="80">80/天</button>' +
            '<button type="button" class="gps-btn ' + (ambCap === 0 ? 'active' : '') + '" data-gps-ambcap="0">不限</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="gps-row">' +
        '<div><div class="gps-label">前台场景感知 & 多分身双簧</div><div class="gps-desc">游戏退出/摸鱼切回/AFK回归自然搭话（不传URL隐私）与子代理交接双簧短对白</div></div>' +
        '<div class="gps-inline">' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (sceneOn ? 'active' : '') + '" data-gps-scene="1">场景开</button>' +
            '<button type="button" class="gps-btn ' + (!sceneOn ? 'active' : '') + '" data-gps-scene="0">场景关</button>' +
          '</div>' +
          '<div class="gps-seg">' +
            '<button type="button" class="gps-btn ' + (subDlgOn ? 'active' : '') + '" data-gps-subdlg="1">双簧开</button>' +
            '<button type="button" class="gps-btn ' + (!subDlgOn ? 'active' : '') + '" data-gps-subdlg="0">双簧关</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    sec.querySelectorAll('[data-gps-mode]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mode = btn.getAttribute('data-gps-mode');
        if (currentState?.settings) currentState.settings.displayMode = mode;
        sendCmd({ type: 'settings', patch: { displayMode: mode } });
        ensureSettingsMounted();
        render(true);
      });
    });
    sec.querySelectorAll('[data-gps-praise]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-praise') === '1';
        if (currentState?.settings) currentState.settings.praiseMode = next;
        sendCmd({ type: 'settings', patch: { praiseMode: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-tok]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-tok') === '1';
        if (currentState?.settings) currentState.settings.tokenReport = next;
        sendCmd({ type: 'settings', patch: { tokenReport: next } });
        ensureSettingsMounted();
        render(true);
      });
    });
    sec.querySelectorAll('[data-gps-quota]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-quota') === '1';
        if (currentState?.settings) currentState.settings.quotaAlert = next;
        sendCmd({ type: 'settings', patch: { quotaAlert: next } });
        ensureSettingsMounted();
      });
    });
    const applyThreshold = (val) => {
      const clamped = Math.max(1, Math.min(50, Math.round(Number(val) || 5)));
      if (currentState?.settings) {
        currentState.settings.quotaAlert = true;
        currentState.settings.quotaThreshold = clamped;
      }
      sendCmd({ type: 'settings', patch: { quotaAlert: true, quotaThreshold: clamped } });
      reEvaluateQuota();
      ensureSettingsMounted();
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
    sec.querySelectorAll('[data-gps-pose]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = btn.getAttribute('data-gps-pose');
        setManualPose(p === 'loaf' ? 'loaf' : '');
        ensureSettingsMounted();
        render(true);
      });
    });
    sec.querySelectorAll('[data-gps-reset]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetPetPosition();
        ensureSettingsMounted();
        render(true);
      });
    });
    sec.querySelectorAll('[data-gps-attach]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-attach') === '1';
        if (currentState?.settings) currentState.settings.desktopAttach = next;
        sendCmd({ type: 'settings', patch: { desktopAttach: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-typing]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-typing') === '1';
        if (currentState?.settings) currentState.settings.typingSync = next;
        sendCmd({ type: 'settings', patch: { typingSync: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-pomo]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = Number(btn.getAttribute('data-gps-pomo') || 45);
        if (currentState?.settings) currentState.settings.pomodoroMin = val;
        sendCmd({ type: 'settings', patch: { pomodoroMin: val } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-skin]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextSkin = btn.getAttribute('data-gps-skin') || 'default';
        if (currentState?.settings) currentState.settings.skin = nextSkin;
        sendCmd({ type: 'settings', patch: { skin: nextSkin } });
        ensureSettingsMounted();
        render(true);
      });
    });
    sec.querySelectorAll('[data-gps-props]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-props') === '1';
        if (currentState?.settings) currentState.settings.pixelProps = next;
        sendCmd({ type: 'settings', patch: { pixelProps: next } });
        ensureSettingsMounted();
        render(true);
      });
    });

    const toneSel = sec.querySelector('[data-gps-tone]');
    if (toneSel) {
      toneSel.addEventListener('change', (e) => {
        e.stopPropagation();
        const val = toneSel.value || 'catgirl';
        if (currentState?.settings) currentState.settings.tonePreset = val;
        sendCmd({ type: 'settings', patch: { tonePreset: val } });
        ensureSettingsMounted();
      });
    }
    sec.querySelectorAll('[data-gps-activity]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = btn.getAttribute('data-gps-activity') || 'normal';
        if (currentState?.settings) currentState.settings.bubbleActivity = act;
        sendCmd({ type: 'settings', patch: { bubbleActivity: act } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-sound]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-sound') === '1';
        if (currentState?.settings) currentState.settings.soundEnabled = next;
        sendCmd({ type: 'settings', patch: { soundEnabled: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelector('[data-gps-save-prompt]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = sec.querySelector('[data-gps-prompt]')?.value || '';
      if (currentState?.settings) currentState.settings.customPrompt = val.trim();
      sendCmd({ type: 'settings', patch: { customPrompt: val } });
      ensureSettingsMounted();
    });
    sec.querySelectorAll('[data-gps-proto]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextP = btn.getAttribute('data-gps-proto') === 'openai' ? 'openai' : 'gemini';
        if (currentState?.settings?.chatProvider) currentState.settings.chatProvider.protocol = nextP;
        sendCmd({ type: 'settings', patch: { chatProvider: { protocol: nextP } } });
        ensureSettingsMounted();
      });
    });
    sec.querySelector('[data-gps-save-provider]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const baseUrl = sec.querySelector('[data-gps-baseurl]')?.value || '';
      const model = sec.querySelector('[data-gps-model]')?.value || '';
      const apiKey = sec.querySelector('[data-gps-apikey]')?.value || '';
      const patchCp = { protocol: proto, baseUrl, model };
      if (apiKey.trim()) patchCp.apiKey = apiKey.trim();
      sendCmd({ type: 'settings', patch: { chatProvider: patchCp } });
      const keyInp = sec.querySelector('[data-gps-apikey]');
      if (keyInp) keyInp.value = '';
    });
    sec.querySelector('[data-gps-clear-key]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      sendCmd({ type: 'settings', patch: { chatProvider: { clearApiKey: true } } });
    });
    sec.querySelectorAll('[data-gps-del-fact]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const fid = btn.getAttribute('data-gps-del-fact');
        if (fid) sendCmd({ type: 'deleteFact', id: fid });
      });
    });
    sec.querySelector('[data-gps-clear-mem]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      sendCmd({ type: 'clearMemory' });
    });
    sec.querySelector('[data-gps-clear-conv]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      sendCmd({ type: 'clearConversations' });
    });
    sec.querySelectorAll('[data-gps-cross]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-cross') === '1';
        if (currentState?.settings) currentState.settings.crossSessionAlert = next;
        sendCmd({ type: 'settings', patch: { crossSessionAlert: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-bgplan]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = btn.getAttribute('data-gps-bgplan') || 'approval_and_plan';
        if (currentState?.settings) currentState.settings.bgPlanAlert = val;
        sendCmd({ type: 'settings', patch: { bgPlanAlert: val } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-alertsound]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-alertsound') === '1';
        if (currentState?.settings) currentState.settings.alertSound = next;
        sendCmd({ type: 'settings', patch: { alertSound: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-remind]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const secVal = Number(btn.getAttribute('data-gps-remind') || 120);
        if (currentState?.settings) currentState.settings.approvalRemindSec = secVal;
        sendCmd({ type: 'settings', patch: { approvalRemindSec: secVal } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-amb]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-amb') === '1';
        if (currentState?.settings) currentState.settings.ambientAiEnabled = next;
        sendCmd({ type: 'settings', patch: { ambientAiEnabled: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-ambcd]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = btn.getAttribute('data-gps-ambcd') || 'normal';
        if (currentState?.settings) currentState.settings.ambientCooldown = val;
        sendCmd({ type: 'settings', patch: { ambientCooldown: val } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-ambcap]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const capVal = Number(btn.getAttribute('data-gps-ambcap') ?? 80);
        if (currentState?.settings) currentState.settings.ambientDailyCap = capVal;
        sendCmd({ type: 'settings', patch: { ambientDailyCap: capVal } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-scene]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-scene') === '1';
        if (currentState?.settings) currentState.settings.sceneAwareness = next;
        sendCmd({ type: 'settings', patch: { sceneAwareness: next } });
        ensureSettingsMounted();
      });
    });
    sec.querySelectorAll('[data-gps-subdlg]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const next = btn.getAttribute('data-gps-subdlg') === '1';
        if (currentState?.settings) currentState.settings.subagentDialogue = next;
        sendCmd({ type: 'settings', patch: { subagentDialogue: next } });
        ensureSettingsMounted();
      });
    });

    return true;
  }

  return { ensureSettingsMounted };
}
