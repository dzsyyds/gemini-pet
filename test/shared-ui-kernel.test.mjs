import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  escHtml,
  stripSparkle,
  STATUS_LABELS,
  MAIN_SPRITE_MAP,
  CHIBI_SPRITE_MAP,
} from '../ui/src/shared/status-model.js';
import {
  renderApprovalStackHtml,
  buildConfirmationListSig,
  createApprovalClickGuardState,
  syncApprovalFirstSeen,
  evaluateApprovalActionClick,
  APPROVAL_APPEAR_GUARD_MS,
  HIGH_RISK_ARM_WINDOW_MS,
} from '../ui/src/shared/approval-card.js';
import { getComposerSourceFiles, computeComposerVersion } from '../scripts/composer-version.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

test('status-model escapes HTML, strips sparkles, and exposes core maps', () => {
  assert.equal(escHtml('<a "b"&c>'), '&lt;a &quot;b&quot;&amp;c&gt;');
  assert.equal(escHtml(null), '');
  assert.equal(stripSparkle('完成啦  ✦✦ '), '完成啦');
  assert.equal(STATUS_LABELS.waiting_approval, '等待审批');
  assert.equal(MAIN_SPRITE_MAP.writing, 'typing-bongo.webp');
  assert.equal(CHIBI_SPRITE_MAP.thinking, 'chibi/f8.webp');
});

test('approval-card renders desktop and composer surfaces with overflow', () => {
  const items = [
    { id: 'c1', kind: 'approval', projectName: 'p1', sessionTitle: 's1', summary: 'run cmd', canQuickAction: true, elapsedSec: 5 },
    { id: 'c2', kind: 'plan_review', projectName: 'p2', sessionTitle: 's2', summary: 'plan?', canQuickAction: false, elapsedSec: 12 },
    { id: 'c3', kind: 'turn_done', projectName: 'p3', sessionTitle: 's3', summary: 'done', elapsedSec: 1 },
    { id: 'c4', kind: 'approval', projectName: 'p4', sessionTitle: 's4', summary: 'edit', canQuickAction: false, elapsedSec: 3 },
    { id: 'c5', kind: 'approval', projectName: 'p5', sessionTitle: 's5', summary: 'extra', canQuickAction: true, elapsedSec: 9 },
  ];

  const deskHtml = renderApprovalStackHtml({ surface: 'desktop', items });
  assert.match(deskHtml, /id="approvalStack"/);
  assert.match(deskHtml, /class="conf-card"/);
  assert.match(deskHtml, /data-conf-act="allow"/);
  assert.match(deskHtml, /\+1 条待确认/);
  assert.match(deskHtml, /id="btnDismissAllConf"/);

  const compHtml = renderApprovalStackHtml({ surface: 'composer', items });
  assert.doesNotMatch(compHtml, /id="approvalStack"/);
  assert.match(compHtml, /class="gp-card"/);
  assert.match(compHtml, /data-gpc-act="allow"/);
  assert.match(compHtml, /\+1 条待确认/);
  assert.match(compHtml, /data-gpc-clear="1"/);

  assert.equal(renderApprovalStackHtml({ surface: 'desktop', items: [] }), '');
  assert.equal(buildConfirmationListSig([]), '');
  assert.match(buildConfirmationListSig(items.slice(0, 2)), /^c1:0:1:5\|c2:0:0:12$/);
});

test('composer-version includes shared UI kernel files deterministically', () => {
  const files = getComposerSourceFiles(PLUGIN_ROOT);
  assert.ok(files.includes('ui/src/shared/status-model.js'));
  assert.ok(files.includes('ui/src/shared/approval-card.js'));
  assert.ok(files.includes('ui/src/skin-tokens.js'));
  const v1 = computeComposerVersion(PLUGIN_ROOT);
  const v2 = computeComposerVersion(PLUGIN_ROOT);
  assert.equal(v1, v2);
});

test('approval anti-misclick guard blocks 450ms allow, allows immediate reject, and enforces 2.6s arm on high-risk', () => {
  const state = createApprovalClickGuardState();
  const items = [
    { id: 'c-low', kind: 'approval', riskLevel: 'low', canQuickAction: true },
    { id: 'c-high', kind: 'approval', riskLevel: 'high', canQuickAction: true },
  ];
  const t0 = 10000;
  syncApprovalFirstSeen(items, t0, state);

  // Cooling HTML check
  const coolingHtml = renderApprovalStackHtml({ surface: 'desktop', items, guardState: state, nowMs: t0 + 100 });
  assert.match(coolingHtml, /is-cooling/);
  assert.match(coolingHtml, /conf-risk-high/);
  assert.match(coolingHtml, />高危</);

  // 200ms < 450ms -> allow blocked, reject allowed
  const c1 = evaluateApprovalActionClick({ confId: 'c-low', decision: 'allow', riskLevel: 'low', nowMs: t0 + 200, state });
  assert.equal(c1.allowed, false);
  assert.equal(c1.reason, 'cooling');

  const r1 = evaluateApprovalActionClick({ confId: 'c-low', decision: 'reject', riskLevel: 'low', nowMs: t0 + 50, state });
  assert.equal(r1.allowed, true);

  // 460ms >= 450ms -> low risk allow passes
  const c2 = evaluateApprovalActionClick({ confId: 'c-low', decision: 'allow', riskLevel: 'low', nowMs: t0 + APPROVAL_APPEAR_GUARD_MS + 10, state });
  assert.equal(c2.allowed, true);

  // High risk: first click arms, second click within 2600ms passes with ackHighRisk
  const h1 = evaluateApprovalActionClick({ confId: 'c-high', decision: 'allow', riskLevel: 'high', nowMs: t0 + 500, state });
  assert.equal(h1.allowed, false);
  assert.equal(h1.reason, 'needs_arm');

  const armedHtml = renderApprovalStackHtml({ surface: 'composer', items: [items[1]], guardState: state, nowMs: t0 + 600 });
  assert.match(armedHtml, /is-armed/);
  assert.match(armedHtml, /再点确认/);

  const h2 = evaluateApprovalActionClick({ confId: 'c-high', decision: 'allow', riskLevel: 'high', nowMs: t0 + 1200, state });
  assert.equal(h2.allowed, true);
  assert.equal(h2.ackHighRisk, true);

  // Re-arming after expiry (> 2600ms) requires arming again
  const h3 = evaluateApprovalActionClick({ confId: 'c-high', decision: 'allow', riskLevel: 'high', nowMs: t0 + 2000, state });
  assert.equal(h3.allowed, false);
  const h4 = evaluateApprovalActionClick({ confId: 'c-high', decision: 'allow', riskLevel: 'high', nowMs: t0 + 2000 + HIGH_RISK_ARM_WINDOW_MS + 100, state });
  assert.equal(h4.allowed, false);
  assert.equal(h4.reason, 'needs_arm');
});
