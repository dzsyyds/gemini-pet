import { escHtml } from './status-model.js';

export const SENTINEL_BADGE_CSS = `
.gp-sentinel-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px;pointer-events:none;}
.gp-sentinel-sweat{display:inline-flex;align-items:center;gap:3px;padding:2px 7px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(56,189,248,.18);color:#bae6fd;border:1px solid rgba(56,189,248,.35);pointer-events:none;}
.gp-sentinel-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:10px;font-size:11px;line-height:1.35;background:rgba(24,24,32,.92);color:#f8fafc;border:1px solid rgba(255,255,255,.16);pointer-events:auto;box-shadow:0 4px 12px rgba(0,0,0,.25);}
.gp-sentinel-pill.alert{border-color:rgba(248,113,113,.55);background:rgba(69,10,10,.92);color:#fecaca;}
.gp-sentinel-pill.amnesia{border-color:rgba(251,191,36,.5);background:rgba(69,26,3,.92);color:#fde68a;}
.gp-sentinel-btn{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.1);color:inherit;border-radius:6px;padding:2px 6px;font-size:10px;font-weight:600;cursor:pointer;}
.gp-sentinel-btn:hover{background:rgba(255,255,255,.2);}
.gp-debrief-card{background:rgba(22,22,30,.94);color:#f8fafc;border:1px solid rgba(143,162,255,.42);border-radius:12px;padding:8px 10px;font-size:12px;line-height:1.4;box-shadow:0 6px 18px rgba(0,0,0,.28);pointer-events:auto;max-width:290px;}
.gp-debrief-card[data-sev="alert"]{border-color:rgba(248,113,113,.65);}
.gp-debrief-card[data-sev="warn"]{border-color:rgba(251,191,36,.6);}
.gp-debrief-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;font-size:11px;font-weight:700;opacity:.9;}
.gp-debrief-actions{display:flex;align-items:center;gap:5px;margin-top:6px;}
.gp-debrief-tl{margin:6px 0 0;padding:6px 0 0 14px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;opacity:.88;max-height:120px;overflow-y:auto;}
.gp-debrief-tl li{margin-bottom:2px;}
`;

export function buildSentinelBadgeState(state) {
  const s = state || {};
  const loop = s.sentinel?.loop || {};
  const ctx = s.sentinel?.context || {};
  const duty = s.duty || {};
  const cfg = s.settings || {};

  const compactNotify = cfg.compactNotify !== false;
  const showSweat = ctx.state === 'HEAVY' || ctx.state === 'FATIGUED';
  const showAmnesia = compactNotify && ctx.state === 'AMNESIA_WINDOW';
  const anchors = Array.isArray(ctx.anchors) ? ctx.anchors.slice(0, 3) : [];
  const showLoopAlert = loop.state === 'ALERT';
  const showDebrief = duty.state === 'DEBRIEF_READY' && Boolean(duty.say);
  const timeline = Array.isArray(duty.timeline) ? duty.timeline.slice(0, 8) : [];

  return {
    showSweat,
    showAmnesia,
    anchors,
    showLoopAlert,
    loopDiagnosis: String(loop.diagnosis || loop.say || '检测到重复报错打转'),
    loopTarget: String(loop.target || ''),
    showDebrief,
    debriefSay: String(duty.say || ''),
    debriefSeverity: String(duty.severity || 'info'),
    timeline,
    digest: [
      showSweat ? 1 : 0,
      showAmnesia ? 1 : 0,
      anchors.join(','),
      showLoopAlert ? loop.digest || '1' : '0',
      showDebrief ? duty.digest || duty.say : '0',
    ].join('|'),
  };
}

export function renderSentinelBadgesHtml({ surface = 'desktop', state } = {}) {
  const b = buildSentinelBadgeState(state);
  if (!b.showSweat && !b.showAmnesia && !b.showLoopAlert) return '';
  const parts = ['<div class="gp-sentinel-row" data-surface="' + escHtml(surface) + '">'];
  if (b.showSweat) {
    parts.push('<span class="gp-sentinel-sweat" aria-hidden="true">💧 上下文偏重</span>');
  }
  if (b.showAmnesia) {
    const anchorBtns = b.anchors
      .map((a) => '<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="' + escHtml(a) + '" title="复制锚点">' + escHtml(a) + '</button>')
      .join('');
    parts.push(
      '<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia">' +
        '<span>🔖 刚压缩过</span>' +
        anchorBtns +
      '</div>'
    );
  }
  if (b.showLoopAlert) {
    parts.push(
      '<div class="gp-sentinel-pill alert" data-gp-sentinel="loop">' +
        '<span>🔁 ' + escHtml(b.loopDiagnosis.slice(0, 32)) + '</span>' +
        '<button type="button" class="gp-sentinel-btn" data-gp-sentinel-copy="' + escHtml(b.loopDiagnosis) + '">复制</button>' +
        '<button type="button" class="gp-sentinel-btn" data-gp-sentinel-snooze="1">稍后</button>' +
      '</div>'
    );
  }
  parts.push('</div>');
  return parts.join('');
}

export function renderDebriefCardHtml({ surface = 'desktop', state, expanded = false } = {}) {
  const b = buildSentinelBadgeState(state);
  if (!b.showDebrief) return '';
  const tlHtml = expanded && b.timeline.length
    ? '<ul class="gp-debrief-tl">' +
      b.timeline.map((item) => '<li>' + escHtml(item.text || item.type || '') + '</li>').join('') +
      '</ul>'
    : '';
  const toggleBtn = b.timeline.length
    ? '<button type="button" class="gp-sentinel-btn" data-gp-duty-toggle="1">' + (expanded ? '收起流水' : '展开流水(' + b.timeline.length + ')') + '</button>'
    : '';
  return (
    '<div class="gp-debrief-card" data-surface="' + escHtml(surface) + '" data-sev="' + escHtml(b.debriefSeverity) + '">' +
      '<div class="gp-debrief-head"><span>📋 离座交接班</span></div>' +
      '<div>' + escHtml(b.debriefSay) + '</div>' +
      '<div class="gp-debrief-actions">' +
        toggleBtn +
        '<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">知道了</button>' +
      '</div>' +
      tlHtml +
    '</div>'
  );
}
