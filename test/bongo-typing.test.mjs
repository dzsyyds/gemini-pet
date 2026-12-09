import test from 'node:test';
import assert from 'node:assert/strict';

import {
  BONGO_TIMING,
  resolveBongoSheetUrl,
  resolveBongoFallbackUrl,
  createBongoSheetController,
  createBongoPulseController,
} from '../ui/src/shared/bongo-typing.js';

function createMockSheetEl() {
  return {
    style: {},
    dataset: {},
  };
}

function createManualClock() {
  let nowMs = 1000;
  let nextId = 1;
  const timers = new Map();
  return {
    now: () => nowMs,
    setTimer(fn, ms) {
      const id = nextId++;
      timers.set(id, { fn, due: nowMs + Math.max(0, ms) });
      return id;
    },
    clearTimer(id) {
      timers.delete(id);
    },
    advance(ms) {
      const target = nowMs + ms;
      while (true) {
        let soonest = null;
        for (const [id, entry] of timers.entries()) {
          if (entry.due <= target && (!soonest || entry.due < soonest.due)) {
            soonest = { id, ...entry };
          }
        }
        if (!soonest) break;
        timers.delete(soonest.id);
        nowMs = soonest.due;
        soonest.fn();
      }
      nowMs = target;
    },
    pendingCount() {
      return timers.size;
    },
  };
}

test('bongo-sheet resolves 1152x640 sheet URLs and falls back cleanly when unavailable', () => {
  assert.equal(resolveBongoSheetUrl('default'), '/sprites/typing-bongo-sheet.webp');
  assert.equal(resolveBongoSheetUrl('sakura'), '/sprites/skins/sakura/typing-bongo-sheet.webp');
  assert.equal(resolveBongoSheetUrl('/sprites/skins/cyber/typing-bongo.webp'), '/sprites/skins/cyber/typing-bongo-sheet.webp');
  assert.equal(resolveBongoFallbackUrl('moonlight'), '/sprites/skins/moonlight/typing-bongo.webp');

  const images = [];
  const sheet = createBongoSheetController({
    baseUrl: '/sprites',
    imageFactory: () => {
      const img = { src: '', onload: null, onerror: null };
      images.push(img);
      return img;
    },
  });

  const el = createMockSheetEl();
  // Before load -> falls back to static typing-bongo.webp (100% 100%, frame 0)
  assert.equal(sheet.sync({ el, skin: 'sakura' }), false);
  assert.equal(el.style.backgroundSize, '100% 100%');
  assert.equal(el.style.backgroundPosition, '0% 0%');
  assert.match(el.style.backgroundImage, /skins\/sakura\/typing-bongo\.webp/);

  // Simulate load failure -> stays cleanly on fallback
  images[0].onerror();
  assert.equal(sheet.getState().failed, true);
  assert.equal(el.dataset.bongoSheet, 'fallback');
  assert.equal(el.style.backgroundSize, '100% 100%');

  // Switch to default and simulate successful decode -> switches to 200% 100% sheet
  sheet.sync({ el, skin: 'default' });
  images[1].onload();
  assert.equal(sheet.getState().ready, true);
  assert.equal(el.dataset.bongoSheet, 'ready');
  assert.equal(el.style.backgroundSize, '200% 100%');
  assert.equal(el.style.backgroundPosition, '0% 0%');
});

test('bongo-typing alternates Frame 0 <-> Frame 1 on tap beats and rests on Frame 0 during thinking pause', () => {
  const clock = createManualClock();
  const images = [];
  const el = createMockSheetEl();
  const sheet = createBongoSheetController({
    baseUrl: '/sprites',
    imageFactory: () => {
      const img = { src: '', onload: null, onerror: null };
      images.push(img);
      return img;
    },
  });
  sheet.sync({ el, skin: 'default' });
  images[0].onload();

  const frames = [];
  const ctrl = createBongoPulseController({
    rng: () => 0.5, // deterministic: 3 taps per burst, 165ms step, 1800ms pause
    now: clock.now,
    setTimer: clock.setTimer,
    clearTimer: clock.clearTimer,
    onTap: (_idx, _total, hand) => {
      frames.push(sheet.tapForHand(hand));
    },
    onRest: () => {
      sheet.rest();
    },
  });

  ctrl.syncCodingActive(true);
  // First tap fires immediately: left hand -> Frame 1 (100% 0%)
  assert.deepEqual(frames, [1]);
  assert.equal(el.style.backgroundPosition, '100% 0%');

  // Advance across remaining taps in burst (3 total taps: left -> right -> left => frames 1, 0, 1)
  clock.advance(400);
  assert.deepEqual(frames, [1, 0, 1]);

  // After restReturnMs (220ms) into the thinking pause, settles cleanly on Frame 0 (0% 0%)
  clock.advance(BONGO_TIMING.restReturnMs + 20);
  assert.equal(sheet.getState().frame, 0);
  assert.equal(el.style.backgroundPosition, '0% 0%');

  // During thinking pause (next 900ms), no extra taps fire
  clock.advance(900);
  assert.deepEqual(frames, [1, 0, 1]);

  // Teardown clears all pending timers immediately
  ctrl.stop();
  assert.equal(clock.pendingCount(), 0);
  assert.equal(sheet.getState().frame, 0);
});

test('bongo-typing locks to Frame 0 and clears timers under static focus mode', () => {
  const clock = createManualClock();
  let staticFocus = false;
  const images = [];
  const el = createMockSheetEl();
  const sheet = createBongoSheetController({
    baseUrl: '/sprites',
    imageFactory: () => {
      const img = { src: '', onload: null, onerror: null };
      images.push(img);
      return img;
    },
  });
  sheet.sync({ el, skin: 'moonlight' });
  images[0].onload();

  const ctrl = createBongoPulseController({
    isActive: () => !staticFocus,
    rng: () => 0.4,
    now: clock.now,
    setTimer: clock.setTimer,
    clearTimer: clock.clearTimer,
    onTap: (_i, _t, hand) => sheet.tapForHand(hand),
    onRest: () => sheet.rest(),
  });

  ctrl.syncCodingActive(true);
  assert.equal(sheet.getState().frame, 1);

  // Enable static focus mode -> syncCodingActive(false) + sheet.sync(staticFocus: true)
  staticFocus = true;
  ctrl.syncCodingActive(false);
  sheet.sync({ el, skin: 'moonlight', staticFocus: true });
  assert.equal(clock.pendingCount(), 0);
  assert.equal(sheet.getState().frame, 0);
  assert.equal(el.style.backgroundPosition, '0% 0%');

  // Input pulses are ignored while static focus is active
  assert.equal(ctrl.notifyInput(), false);
  assert.equal(sheet.getState().frame, 0);
});
