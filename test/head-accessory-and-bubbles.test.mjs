import test from 'node:test';
import assert from 'node:assert/strict';

import {
  HEAD_ACCESSORY_OPTIONS,
  HEAD_ACCESSORY_SPECS,
  resolveHeadAccessory,
  getHeadAccessoryTheme,
  createHeadAccessoryOverlay,
} from '../ui/src/shared/head-accessory-overlay.js';
import {
  renderBubbleContentHtml,
  getPersonaSwitchPreview,
} from '../ui/src/shared/bubble-themes.js';

function createMockElement(tag = 'div') {
  const classes = new Set();
  const props = new Map();
  return {
    tagName: tag.toUpperCase(),
    className: '',
    dataset: {},
    innerHTML: '',
    style: {
      setProperty(k, v) { props.set(k, v); },
      getPropertyValue(k) { return props.get(k) || ''; },
    },
    classList: {
      add(...cs) { cs.forEach((c) => classes.add(c)); },
      remove(...cs) { cs.forEach((c) => classes.delete(c)); },
      contains(c) { return classes.has(c); },
    },
    setAttribute() {},
  };
}

test('head-accessory resolves auto late-night/sleeping sleepcap and explicit 5 accessories', () => {
  assert.equal(HEAD_ACCESSORY_OPTIONS.length, 7);
  assert.equal(Object.keys(HEAD_ACCESSORY_SPECS).length, 5);

  assert.equal(resolveHeadAccessory('off', { status: 'sleeping', hour: 2 }), '');
  assert.equal(resolveHeadAccessory('auto', { status: 'idle', hour: 14 }), '');
  assert.equal(resolveHeadAccessory('auto', { status: 'idle', hour: 23 }), 'sleepcap');
  assert.equal(resolveHeadAccessory('auto', { status: 'idle', hour: 3 }), 'sleepcap');
  assert.equal(resolveHeadAccessory('auto', { status: 'sleeping', hour: 14 }), 'sleepcap');

  for (const id of ['sleepcap', 'crown', 'beret', 'bow', 'sprout']) {
    assert.equal(resolveHeadAccessory(id, { status: 'idle', hour: 14 }), id);
  }
  assert.notEqual(getHeadAccessoryTheme('sakura').primary, getHeadAccessoryTheme('cyber').primary);
});

test('head-accessory overlay hides instantly on grab_nape drag and restores cleanly', () => {
  const prevDoc = globalThis.document;
  globalThis.document = { createElement: createMockElement };
  try {
    const overlay = createHeadAccessoryOverlay({ surface: 'desktop' });
    const shown = overlay.update({ setting: 'crown', status: 'idle', skin: 'moonlight', instantHide: false });
    assert.equal(shown, 'crown');
    assert.equal(overlay.getState().visible, true);
    assert.equal(overlay.getState().instantHide, false);
    assert.match(overlay.el.innerHTML, /<svg/);

    const hidden = overlay.update({ setting: 'crown', status: 'idle', skin: 'moonlight', instantHide: true });
    assert.equal(hidden, '');
    assert.equal(overlay.getState().visible, false);
    assert.equal(overlay.getState().instantHide, true);
  } finally {
    globalThis.document = prevDoc;
  }
});

test('code-safe [emote:xxx] rendering and persona switch previews', () => {
  const html = renderBubbleContentHtml('测试通过 [emote:happy] `<script>[emote:love]</script>` [表情包:思考]');
  assert.match(html, /data-emote="happy"/);
  assert.match(html, /data-emote="thinking"/);
  assert.doesNotMatch(html, /data-emote="love"/);
  assert.match(html, /&lt;script&gt;\[emote:love\]&lt;\/script&gt;/);

  for (const id of ['catgirl', 'roast_dev', 'gentle_senpai', 'tsundere', 'genki', 'concise']) {
    const pv = getPersonaSwitchPreview(id);
    assert.ok(pv.text.length > 5);
    assert.ok(['stars', 'hearts', 'bolt'].includes(pv.fx));
  }
});
