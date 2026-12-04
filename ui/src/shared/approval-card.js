import { escHtml } from './status-model.js';

function getKindIconSvg(kind) {
  if (kind === 'plan_review') {
    return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>';
  }
  if (kind === 'turn_done') {
    return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
  }
  return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>';
}

export function buildConfirmationListSig(items) {
  if (!Array.isArray(items) || !items.length) return '';
  return items
    .map((x) => `${x.id}:${x.remindCount || 0}:${x.canQuickAction ? 1 : 0}:${x.elapsedSec || 0}`)
    .join('|');
}

export function renderApprovalStackHtml({ surface = 'desktop', items = [], maxVisible = 4 } = {}) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length) return '';
  const visible = list.slice(0, Math.max(1, maxVisible));
  const extraCount = Math.max(0, list.length - visible.length);
  const isDesktop = surface === 'desktop';

  const cardsHtml = visible.map((c) => {
    const kindCls = c.kind === 'plan_review' ? 'plan' : c.kind === 'turn_done' ? 'done' : '';
    const kindIcon = getKindIconSvg(c.kind);
    const kindTxt = c.kind === 'plan_review' ? `${kindIcon}等拍板` : c.kind === 'turn_done' ? `${kindIcon}已完成` : `${kindIcon}待审批`;
    const idEsc = escHtml(c.id);

    let actsHtml = '';
    if (isDesktop) {
      if (c.kind === 'approval' && c.canQuickAction) {
        actsHtml = '<div class="conf-actions">' +
          '<button class="conf-act allow" data-conf-act="allow" data-conf-id="' + idEsc + '">允许</button>' +
          '<button class="conf-act reject" data-conf-act="reject" data-conf-id="' + idEsc + '">拒绝</button>' +
          '</div>';
      } else if (c.kind === 'plan_review') {
        actsHtml = '<div class="conf-actions">' +
          (c.canQuickAction
            ? '<button class="conf-act allow" data-conf-act="allow" data-conf-id="' + idEsc + '">同意继续</button>' +
              '<button class="conf-act" data-conf-focus="1" data-conf-id="' + idEsc + '">去查看</button>'
            : '<button class="conf-act allow" data-conf-focus="1" data-conf-id="' + idEsc + '">去拍板</button>') +
          '<button class="conf-act" data-conf-dis="' + idEsc + '">已处理</button>' +
          '</div>';
      }
      return '<div class="conf-card" data-conf-id="' + idEsc + '" data-conf-wt="' + escHtml(c.windowTitle || '') + '" data-conf-pn="' + escHtml(c.projectName || '') + '">' +
        '<div class="conf-head">' +
          '<span class="conf-proj"><span class="conf-dot" style="background:' + escHtml(c.projectColor || '#a1a1aa') + '"></span>' + escHtml((c.projectName || 'Antigravity') + ' · ' + (c.sessionTitle || '')) + '</span>' +
          '<span class="conf-right">' +
            '<span class="conf-kind ' + kindCls + '">' + kindTxt + '</span>' +
            '<span class="conf-time">' + (c.elapsedSec || 0) + 's</span>' +
            '<button class="conf-dismiss" title="忽略" data-conf-dis="' + idEsc + '">×</button>' +
          '</span>' +
        '</div>' +
        '<div class="conf-sum">' + escHtml(c.summary || '') + '</div>' +
        actsHtml +
      '</div>';
    }

    if (c.kind === 'approval' && c.canQuickAction) {
      actsHtml = '<div class="gp-card-acts">' +
        '<button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="' + idEsc + '">允许</button>' +
        '<button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="' + idEsc + '">拒绝</button>' +
        '</div>';
    } else if (c.kind === 'plan_review') {
      actsHtml = c.canQuickAction
        ? '<div class="gp-card-acts">' +
            '<button type="button" class="gp-card-act allow" data-gpc-act="allow" data-gpc-id="' + idEsc + '">同意继续</button>' +
            '<button type="button" class="gp-card-act" data-gpc-focus="' + idEsc + '">去查看</button>' +
            '<button type="button" class="gp-card-act" data-gpc-del="' + idEsc + '">已处理</button>' +
          '</div>'
        : '<div class="gp-card-acts">' +
            '<button type="button" class="gp-card-act" data-gpc-focus="' + idEsc + '">去拍板</button>' +
            '<button type="button" class="gp-card-act" data-gpc-del="' + idEsc + '">已处理</button>' +
          '</div>';
    }

    return '<div class="gp-card" data-gpc-card="' + idEsc + '">' +
      '<div class="gp-card-head">' +
        '<span class="gp-card-proj"><span class="gp-card-dot" style="background:' + escHtml(c.projectColor || '#a1a1aa') + '"></span>' + escHtml((c.projectName || 'Antigravity') + ' · ' + (c.sessionTitle || '')) + '</span>' +
        '<span class="gp-card-meta">' +
          '<span class="gp-card-kind ' + kindCls + '">' + kindTxt + '</span>' +
          '<span>' + (c.elapsedSec || 0) + 's</span>' +
          '<button type="button" class="gp-card-del" data-gpc-del="' + idEsc + '" title="忽略">×</button>' +
        '</span>' +
      '</div>' +
      '<div class="gp-card-sum">' + escHtml(c.summary || '') + '</div>' +
      actsHtml +
    '</div>';
  }).join('');

  if (isDesktop) {
    const overflowHtml = extraCount > 0
      ? '<div class="conf-overflow"><span>+' + extraCount + ' 条待确认</span><button class="conf-dismiss" id="btnDismissAllConf" title="忽略全部">忽略全部</button></div>'
      : '';
    return '<div class="approval-stack" id="approvalStack">' + cardsHtml + overflowHtml + '</div>';
  }

  const overflowHtml = extraCount > 0
    ? '<div class="gp-stack-more"><span>+' + extraCount + ' 条待确认</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="忽略全部">忽略全部</button></div>'
    : '';
  return cardsHtml + overflowHtml;
}
