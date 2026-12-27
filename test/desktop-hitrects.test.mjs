import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const desktopJsPath = path.resolve(__dirname, '..', 'ui', 'src', 'desktop.js');
const desktopSrc = fs.readFileSync(desktopJsPath, 'utf8');

test('desktop.js clamps hitRects to viewport and deduplicates unchanged payloads', () => {
  assert.match(desktopSrc, /const vw = Math\.max\(1, Number\(window\.innerWidth\) \|\| 450\)/);
  assert.match(desktopSrc, /const vh = Math\.max\(1, Number\(window\.innerHeight\) \|\| 640\)/);
  assert.match(desktopSrc, /Math\.max\(0, r\.left - 6\)/);
  assert.match(desktopSrc, /Math\.max\(0, r\.top - 6\)/);
  assert.match(desktopSrc, /Math\.min\(vw, r\.right \+ 6\)/);
  assert.match(desktopSrc, /Math\.min\(vh, r\.bottom \+ 6\)/);
  assert.match(desktopSrc, /#approvalStack \.conf-card/);
  assert.match(desktopSrc, /sig === lastHitRectsSig/);
});

test('desktop.js re-syncs hitRects on resize, ResizeObserver, and post-resize followups', () => {
  assert.match(desktopSrc, /window\.addEventListener\('resize', \(\) => schedulePushHitRects\(false\)\)/);
  assert.match(desktopSrc, /new ResizeObserver\(\(\) => schedulePushHitRects\(false\)\)/);
  assert.match(desktopSrc, /for \(const ms of \[90, 240\]\)/);
  assert.match(desktopSrc, /schedulePushHitRects\(true\)/);
});

test('desktop.js includes stack, sentinel, and bubble heights in stackState report', () => {
  assert.match(desktopSrc, /function syncDesktopStackHeight\(pendingCount\)/);
  assert.match(desktopSrc, /const stackEl = document\.getElementById\('approvalStack'\)/);
  assert.match(desktopSrc, /const sentinelEl = document\.getElementById\('sentinelSlot'\)/);
  assert.match(desktopSrc, /const dragEl = document\.getElementById\('dragHandle'\)/);
  assert.match(desktopSrc, /abovePetsCssH/);
  assert.match(desktopSrc, /postHost\(\{ type: 'stackState', count: pendingCount, height: reportHeight \}\)/);
});

test('desktop.js visualKey tracks confirmation kind, subtype, and riskLevel without elapsedSec churn', () => {
  assert.match(desktopSrc, /x\.kind \|\| ''/);
  assert.match(desktopSrc, /x\.subtype \|\| ''/);
  assert.match(desktopSrc, /x\.riskLevel \|\| ''/);
  const vkMatch = desktopSrc.match(/const visualKey = JSON\.stringify\(\{[\s\S]*?\}\);/);
  assert.ok(vkMatch, 'visualKey block should exist');
  assert.doesNotMatch(vkMatch[0], /elapsedSec/);
});

test('desktop.js handles already_resolved, cooling, and focus click feedback cleanly', () => {
  assert.match(desktopSrc, /check\.reason === 'cooling'/);
  assert.match(desktopSrc, /res\?\.error === 'already_resolved' \|\| res\?\.error === 'not_found'/);
  assert.match(desktopSrc, /已切到对应会话/);
  assert.match(desktopSrc, /已拉起 Antigravity 窗口/);
});

test('desktop.js deduplicates local and follow-up SSE focusIde triggers within 650ms', () => {
  const fnMatch = desktopSrc.match(/let lastLocalFocusIdeAt = 0;[\s\S]*?function requestFocusIde\([\s\S]*?\n\}/);
  assert.ok(fnMatch, 'requestFocusIde helper should exist');
  assert.match(desktopSrc, /requestFocusIde\(data\.windowTitle \|\| '', data\.projectName \|\| '', \{ fromSse: true \}\)/);
  assert.doesNotMatch(desktopSrc, /postHost\(\{ type: 'focusIde'/);

  let fakeNow = 1000;
  const posted = [];
  const postHost = (msg) => posted.push(msg);
  const DateShim = { now: () => fakeNow };
  const requestFocusIde = new Function('postHost', 'Date', `${fnMatch[0]}\nreturn requestFocusIde;`)(postHost, DateShim);

  assert.equal(requestFocusIde('Win A', 'projA'), true);
  assert.equal(posted.length, 1);

  fakeNow = 1200;
  assert.equal(requestFocusIde('Win A', 'projA', { fromSse: true }), false);
  assert.equal(posted.length, 1);

  fakeNow = 1700;
  assert.equal(requestFocusIde('Win B', 'projB', { fromSse: true }), true);
  assert.equal(posted.length, 2);
  assert.deepEqual(posted[1], { type: 'focusIde', windowTitle: 'Win B', projectName: 'projB' });
});
