import test from 'node:test';
import assert from 'node:assert/strict';

import {
  HEAD_ACCESSORY_OPTIONS,
  HEAD_ACCESSORY_SPECS,
  HEAD_ACCESSORY_SKINNED_IDS,
  resolveHeadAccessory,
  resolveHeadAccessoryUrl,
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
  const listeners = new Map();
  const children = [];
  return {
    tagName: tag.toUpperCase(),
    className: '',
    dataset: {},
    innerHTML: '',
    src: '',
    alt: '',
    children,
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
    appendChild(child) { children.push(child); return child; },
    addEventListener(type, fn) { listeners.set(type, fn); },
    trigger(type) {
      const fn = listeners.get(type);
      if (fn) fn();
    },
  };
}

test('head-accessory resolves auto late-night/sleeping sleepcap and explicit 5 accessories', () => {
  assert.equal(HEAD_ACCESSORY_OPTIONS.length, 7);
  assert.equal(Object.keys(HEAD_ACCESSORY_SPECS).length, 5);
  assert.deepEqual([...HEAD_ACCESSORY_SKINNED_IDS], ['beret', 'sleepcap', 'bow']);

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

test('head-accessory URL resolution supports per-skin fabric variants and universal fallbacks', () => {
  assert.equal(resolveHeadAccessoryUrl('beret', 'default', { baseUrl: '/sprites', cacheBust: 'acc-v2' }), '/sprites/acc-beret.webp?v=acc-v2');
  assert.equal(resolveHeadAccessoryUrl('beret', 'sakura', { baseUrl: '/sprites', cacheBust: 'acc-v2' }), '/sprites/skins/sakura/acc-beret.webp?v=acc-v2');
  assert.equal(resolveHeadAccessoryUrl('sleepcap', 'cyber', { baseUrl: 'http://127.0.0.1:47921/sprites/', cacheBust: 'acc-v2' }), 'http://127.0.0.1:47921/sprites/skins/cyber/acc-sleepcap.webp?v=acc-v2');
  assert.equal(resolveHeadAccessoryUrl('bow', 'moonlight', { baseUrl: '/sprites', cacheBust: '' }), '/sprites/skins/moonlight/acc-bow.webp');
  assert.equal(resolveHeadAccessoryUrl('crown', 'sakura', { baseUrl: '/sprites', cacheBust: 'acc-v2' }), '/sprites/acc-crown.webp?v=acc-v2');
  assert.equal(resolveHeadAccessoryUrl('sprout', 'cyber', { baseUrl: '/sprites', cacheBust: 'acc-v2' }), '/sprites/acc-sprout.webp?v=acc-v2');
  assert.equal(resolveHeadAccessoryUrl('off', 'default'), '');
});

test('head-accessory overlay renders painterly WebP, updates skin src, falls back to SVG, and hides on drag', () => {
  const prevDoc = globalThis.document;
  globalThis.document = { createElement: createMockElement };
  try {
    const overlay = createHeadAccessoryOverlay({ surface: 'desktop', baseUrl: '/sprites', cacheBust: 'acc-v2' });
    const shown = overlay.update({ setting: 'beret', status: 'idle', skin: 'default', instantHide: false });
    assert.equal(shown, 'beret');
    assert.equal(overlay.getState().visible, true);
    assert.equal(overlay.getState().instantHide, false);
    assert.equal(overlay.getState().src, '/sprites/acc-beret.webp?v=acc-v2');
    assert.equal(overlay.el.children.length, 1);
    assert.equal(overlay.el.children[0].className, 'gp-head-acc-img');
    assert.equal(overlay.el.children[0].src, '/sprites/acc-beret.webp?v=acc-v2');

    // Switching skin updates the WebP URL for skinned accessories
    overlay.update({ setting: 'beret', status: 'idle', skin: 'sakura', instantHide: false });
    assert.equal(overlay.getState().src, '/sprites/skins/sakura/acc-beret.webp?v=acc-v2');
    const lastImg = overlay.el.children[overlay.el.children.length - 1];
    assert.equal(lastImg.src, '/sprites/skins/sakura/acc-beret.webp?v=acc-v2');

    // Image load failure gracefully falls back to pure SVG
    lastImg.trigger('error');
    assert.equal(overlay.getState().src, '');
    assert.match(overlay.el.innerHTML, /<svg/);

    // Instant hide during grab_nape drag
    const hidden = overlay.update({ setting: 'beret', status: 'idle', skin: 'sakura', instantHide: true });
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
