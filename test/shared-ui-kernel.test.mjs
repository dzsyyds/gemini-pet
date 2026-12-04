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
