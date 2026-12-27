import { escHtml } from './status-model.js';

export const SENTINEL_BADGE_CSS = `
.gp-sentinel-slot{display:flex;flex-direction:column;align-items:flex-end;gap:4px;max-width:min(320px,100%);box-sizing:border-box;pointer-events:none;}
.gp-sentinel-row{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;align-items:center;max-width:100%;margin-bottom:6px;box-sizing:border-box;pointer-events:none;}
.gp-sentinel-dot{width:6px;height:6px;border-radius:999px;background:var(--pet-accent,#8FA2FF);flex:0 0 auto;}
.gp-sentinel-dot.is-warn{background:#fdd663;}
.gp-sentinel-dot.is-alert{background:#f28b82;}
.gp-sentinel-dot.is-accent{background:var(--pet-accent,#8FA2FF);}
.gp-sentinel-sweat{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:16px;font-size:12.5px;font-weight:450;line-height:1.45;letter-spacing:0.1px;background:rgba(27,28,31,.96);color:#e3e3e3;border:1px solid rgba(255,255,255,.08);box-shadow:0 8px 24px -6px rgba(0,0,0,.48),0 2px 6px rgba(0,0,0,.24);pointer-events:none;}
.gp-sentinel-pill{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px;max-width:min(320px,100%);padding:8px 13px;border-radius:16px;font-size:12.5px;font-weight:450;line-height:1.45;letter-spacing:0.1px;background:rgba(27,28,31,.96);color:#e3e3e3;border:1px solid rgba(255,255,255,.08);box-sizing:border-box;overflow:hidden;pointer-events:auto;box-shadow:0 8px 24px -6px rgba(0,0,0,.48),0 2px 6px rgba(0,0,0,.24);}
.gp-sentinel-pill.amnesia{flex-direction:column;align-items:flex-start;gap:6px;}
.gp-sentinel-pill.alert{border-color:rgba(242,139,130,.36);}
.gp-sentinel-head{display:flex;align-items:center;gap:7px;width:100%;white-space:nowrap;}
.gp-sentinel-title{white-space:nowrap;}
.gp-sentinel-close{border:none;background:transparent;color:#9aa0a6;font-size:14px;line-height:1;padding:0 2px;margin-left:auto;cursor:pointer;transition:color 140ms cubic-bezier(0.2,0,0,1);}
.gp-sentinel-close:hover{color:#e3e3e3;}
.gp-sentinel-anchors{display:flex;flex-wrap:wrap;gap:5px;max-width:100%;}
.gp-sentinel-btn{border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.07);color:#e3e3e3;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:500;line-height:1.35;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;box-sizing:border-box;cursor:pointer;transition:background-color 140ms cubic-bezier(0.2,0,0,1),border-color 140ms cubic-bezier(0.2,0,0,1),color 140ms cubic-bezier(0.2,0,0,1);}
.gp-sentinel-btn:hover{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.18);color:#ffffff;}
.gp-debrief-card{background:rgba(27,28,31,.96);color:#e3e3e3;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:10px 13px;font-size:12.5px;line-height:1.45;box-shadow:0 8px 24px -6px rgba(0,0,0,.48),0 2px 6px rgba(0,0,0,.24);pointer-events:auto;max-width:min(320px,100%);box-sizing:border-box;}
.gp-debrief-card[data-sev="alert"]{border-color:rgba(242,139,130,.4);}
.gp-debrief-card[data-sev="warn"]{border-color:rgba(253,214,99,.38);}
.gp-debrief-head{display:flex;align-items:center;gap:7px;margin-bottom:4px;font-size:12px;font-weight:600;color:#e3e3e3;}
.gp-debrief-actions{display:flex;align-items:center;gap:6px;margin-top:8px;}
.gp-debrief-tl{margin:6px 0 0;padding:6px 0 0 14px;border-top:1px solid rgba(255,255,255,.08);font-size:11px;color:#9aa0a6;max-height:120px;overflow-y:auto;}
.gp-debrief-tl li{margin-bottom:2px;}
`;

export function formatAnchorPath(rawPath, { includeParent = false } = {}) {
  const full = String(rawPath || '').trim();
  if (!full) return '';
  const sep = full.includes('\\') ? '\\' : '/';
  const parts = full.split(/[\\/]+/).filter(Boolean);
  if (parts.length === 0) return full;
  if (!includeParent || parts.length === 1) return parts[parts.length - 1];
  return `${parts[parts.length - 2]}${sep}${parts[parts.length - 1]}`;
}

export const AMNESIA_AUTO_DISMISS_MS = 8000;

export function makeCompactionKey(ctx) {
  if (!ctx || ctx.state !== 'AMNESIA_WINDOW') return '';
  const ts = Number(ctx.lastCompactionAt || 0);
  if (ts > 0) return `ts:${ts}`;
  const anchors = Array.isArray(ctx.anchors) ? ctx.anchors.slice(0, 3).join(',') : '';
  return anchors ? `anc:${anchors}` : 'amnesia:1';
}

export function buildSentinelBadgeState(state, opts = {}) {
  const s = state || {};
  const loop = s.sentinel?.loop || {};
  const ctx = s.sentinel?.context || {};
  const duty = s.duty || {};
  const cfg = s.settings || {};

  const compactNotify = cfg.compactNotify !== false;
  const mainStatus = String(s.main?.status || '');
  const isQuietPet = mainStatus === 'idle' || mainStatus === 'sleeping' || mainStatus === 'bored';
  const lastCompAt = Number(ctx.lastCompactionAt || 0);
  const compKey = makeCompactionKey(ctx);
  const dismissedByTs = Boolean(opts.dismissedCompactionAt && lastCompAt && opts.dismissedCompactionAt === lastCompAt);
  const dismissedByKey = Boolean(opts.dismissedCompactionKey && compKey && opts.dismissedCompactionKey === compKey);
  const dismissed = dismissedByTs || dismissedByKey;
  const expiredUi = Boolean(opts.amnesiaUiExpired);
  const hovered = Boolean(opts.hovered);

  const showSweat = ctx.state === 'HEAVY' || ctx.state === 'FATIGUED';
  const showAmnesia =
    compactNotify &&
    ctx.state === 'AMNESIA_WINDOW' &&
    !dismissed &&
    !expiredUi &&
    (hovered || !isQuietPet);
  const anchors = Array.isArray(ctx.anchors) ? ctx.anchors.slice(0, 3) : [];
  const showLoopAlert = loop.state === 'ALERT';
  const showDebrief = duty.state === 'DEBRIEF_READY' && Boolean(duty.say);
  const timeline = Array.isArray(duty.timeline) ? duty.timeline.slice(0, 8) : [];

  return {
    showSweat,
    showAmnesia,
    lastCompactionAt: lastCompAt,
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

export function renderSentinelBadgesHtml({ surface = 'desktop', state, badgeOpts } = {}) {
  const b = buildSentinelBadgeState(state, badgeOpts);
  if (!b.showSweat && !b.showAmnesia && !b.showLoopAlert) return '';
  const parts = ['<div class="gp-sentinel-row" data-surface="' + escHtml(surface) + '">'];
  if (b.showSweat) {
    parts.push('<span class="gp-sentinel-sweat" aria-hidden="true"><span class="gp-sentinel-dot"></span><span>上下文偏重</span></span>');
  }
  if (b.showAmnesia) {
    const baseCounts = new Map();
    for (const a of b.anchors) {
      const base = formatAnchorPath(a);
      baseCounts.set(base, (baseCounts.get(base) || 0) + 1);
    }
    const anchorBtns = b.anchors
      .map((a) => {
        const base = formatAnchorPath(a);
        const label = formatAnchorPath(a, { includeParent: (baseCounts.get(base) || 0) > 1 });
        return '<button type="button" class="gp-sentinel-btn" data-gp-anchor-copy="' + escHtml(a) + '" title="' + escHtml(a) + '">' + escHtml(label) + '</button>';
      })
      .join('');
    parts.push(
      '<div class="gp-sentinel-pill amnesia" data-gp-sentinel="amnesia">' +
        '<div class="gp-sentinel-head">' +
          '<span class="gp-sentinel-dot is-warn" aria-hidden="true"></span>' +
          '<span class="gp-sentinel-title">刚压缩过</span>' +
          '<button type="button" class="gp-sentinel-close" data-gp-amnesia-close="1" title="关闭提示" aria-label="关闭">×</button>' +
        '</div>' +
        (anchorBtns ? '<div class="gp-sentinel-anchors">' + anchorBtns + '</div>' : '') +
      '</div>'
    );
  }
  if (b.showLoopAlert) {
    parts.push(
      '<div class="gp-sentinel-pill alert" data-gp-sentinel="loop">' +
        '<span class="gp-sentinel-dot is-alert" aria-hidden="true"></span><span>' + escHtml(b.loopDiagnosis.slice(0, 32)) + '</span>' +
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
      '<div class="gp-debrief-head"><span class="gp-sentinel-dot is-accent" aria-hidden="true"></span><span>离座交接班</span></div>' +
      '<div>' + escHtml(b.debriefSay) + '</div>' +
      '<div class="gp-debrief-actions">' +
        toggleBtn +
        '<button type="button" class="gp-sentinel-btn" data-gp-duty-ack="1">知道了</button>' +
      '</div>' +
      tlHtml +
    '</div>'
  );
}
