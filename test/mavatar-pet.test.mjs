import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  MAVATAR_SKINS,
  MAVATAR_MODE_EXPRESSIONS,
  FOCUS_WORK_MOTION,
  resolveMavatarMode,
  computeFullBlinkOpen,
  computeFocusWorkMotion,
} from '../ui/src/shared/mavatar-pet.js';
import {
  BONGO_TIMING,
  createBongoPulseController,
} from '../ui/src/shared/bongo-typing.js';
import {
  WORK_PROP_SKIN_THEMES,
  WORK_PROP_CSS,
  getWorkPropTheme,
  resolveWorkPropMode,
} from '../ui/src/shared/bongo-prop-overlay.js';
import {
  MAIN_SPRITE_MAP,
  STATUS_LABELS,
} from '../ui/src/shared/status-model.js';
import {
  AMNESIA_AUTO_DISMISS_MS,
  makeCompactionKey,
  buildSentinelBadgeState,
} from '../ui/src/shared/sentinel-badges.js';

describe('mavatar-pet official runtime adapter, zero halfLidded & aligned grab_nape', () => {
  it('routes idle/working/thinking/happy/stretch/sulk/sleeping/grab_nape and keeps dedicated props as HD sprites', () => {
    assert.equal(resolveMavatarMode('idle'), 'idle');
    assert.equal(resolveMavatarMode('bored'), 'idle');
    assert.equal(resolveMavatarMode('thinking'), null);
    assert.equal(resolveMavatarMode('planning'), null);
    assert.equal(resolveMavatarMode('idle', { hasOverrideSprite: true, overrideSprite: 'thinking.webp' }), null);
    assert.equal(resolveMavatarMode('reading'), 'working');
    assert.equal(resolveMavatarMode('terminal'), 'working');
    assert.equal(resolveMavatarMode('writing'), 'working');
    assert.equal(resolveMavatarMode('coding'), 'working');
    assert.equal(resolveMavatarMode('working'), 'working');
    assert.equal(resolveMavatarMode('happy'), 'happy');
    assert.equal(resolveMavatarMode('puffed'), 'happy');
    assert.equal(resolveMavatarMode('coaxed'), 'happy');
    assert.equal(resolveMavatarMode('surprised'), 'happy');
    assert.equal(resolveMavatarMode('idle', { headpat: true }), 'happy');
    assert.equal(resolveMavatarMode('idle', { isTyping: true }), 'working');
    assert.equal(resolveMavatarMode('stretch'), 'stretch');
    assert.equal(resolveMavatarMode('sulk'), 'sulk');
    assert.equal(resolveMavatarMode('sleeping'), 'sleeping');
    assert.equal(resolveMavatarMode('idle', { isDragging: true }), 'grab_nape');
    assert.equal(resolveMavatarMode('idle', { hasOverrideSprite: true, overrideSprite: 'grab-nape-squint.webp' }), 'grab_nape');
    assert.equal(resolveMavatarMode('idle', { hasOverrideSprite: true, overrideSprite: 'typing-bongo.webp' }), 'working');
    assert.equal(resolveMavatarMode('idle', { hasOverrideSprite: true, overrideSprite: 'surprised.webp' }), 'happy');

    // Dedicated full-body props / walking / peeking yield to HD sprites
    assert.equal(resolveMavatarMode('celebrating'), null);
    assert.equal(resolveMavatarMode('loaf'), null);
    assert.equal(resolveMavatarMode('dizzy'), null);
    assert.equal(resolveMavatarMode('redhot'), null);
    assert.equal(resolveMavatarMode('idle', { isPeeking: true }), null);
    assert.equal(resolveMavatarMode('idle', { isWalking: true }), null);
    assert.equal(resolveMavatarMode('idle', { hasOverrideSprite: true, overrideSprite: 'drink.webp' }), null);
  });

  it('never maps any live mode to halfLidded', () => {
    const src = fs.readFileSync(path.resolve(process.cwd(), 'ui/src/shared/mavatar-pet.js'), 'utf8');
    assert.doesNotMatch(src, /setExpression\(\s*['"]halfLidded['"]\s*\)/);
    assert.equal(MAVATAR_MODE_EXPRESSIONS.thinking, 'open');
    assert.equal(MAVATAR_MODE_EXPRESSIONS.working, 'open');
    assert.equal(MAVATAR_MODE_EXPRESSIONS.sulk, 'open');
    assert.equal(MAVATAR_MODE_EXPRESSIONS.happy, 'smile');
    assert.equal(MAVATAR_MODE_EXPRESSIONS.stretch, 'closed_then_open');
    assert.equal(MAVATAR_MODE_EXPRESSIONS.sleeping, 'closed');
  });

  it('desktop UI enforces no cursor:move, inline bubble close, contact shadow, and poke/landing safeguards', () => {
    const buildSrc = fs.readFileSync(path.resolve(process.cwd(), 'ui/src/build.mjs'), 'utf8');
    const desktopSrc = fs.readFileSync(path.resolve(process.cwd(), 'ui/src/desktop.js'), 'utf8');
    assert.doesNotMatch(buildSrc, /cursor:\s*move/);
    assert.match(buildSrc, /\.main-wrap\s*\{[^}]*cursor:\s*grab;/);
    assert.match(buildSrc, /cursor:\s*grabbing/);
    assert.match(buildSrc, /\.pet-contact-shadow\s*\{/);
    assert.doesNotMatch(desktopSrc, /class="toolbar"/);
    assert.match(desktopSrc, /id="btnHide"/);
    assert.match(desktopSrc, /triggerDesktopPokeJelly/);
    assert.match(desktopSrc, /seenOnlineGreeting/);
  });

  it('holds eyeOpen=0 for 100ms during blink (>60ms sprite fade) so every blink closes fully', () => {
    assert.equal(computeFullBlinkOpen(-0.1), 1.0);
    assert.equal(computeFullBlinkOpen(0.0), 1.0);
    // Hold window [0.02 .. 0.12] -> 100ms at exact 0.0
    for (const t of [0.02, 0.04, 0.07, 0.10, 0.119]) {
      assert.equal(computeFullBlinkOpen(t), 0.0, `expected 0.0 at t=${t}`);
    }
    assert.equal(computeFullBlinkOpen(0.16), 1.0);
    assert.equal(computeFullBlinkOpen(0.25), 1.0);
  });

  it('has all 8 skin .mavatar archives (4 standing + 4 grab-nape) packed on disk without eyes_half', () => {
    const dir = path.resolve(process.cwd(), 'assets/mavatar');
    for (const skin of MAVATAR_SKINS) {
      for (const suffix of ['', '-grab-nape']) {
        const p = path.join(dir, `${skin}${suffix}.mavatar`);
        assert.ok(fs.existsSync(p), `missing ${p}`);
        assert.ok(fs.statSync(p).size > 100_000, `${skin}${suffix}.mavatar unexpectedly small`);
        const raw = fs.readFileSync(p).toString('latin1');
        assert.equal(raw.includes('eyes_half_'), false, `${skin}${suffix}.mavatar must not contain eyes_half`);
      }
    }
  });

  it('dedups and auto-dismisses amnesia compact bubble after 8s even when hovered', () => {
    assert.equal(AMNESIA_AUTO_DISMISS_MS, 8000);
    const ctx = { state: 'AMNESIA_WINDOW', lastCompactionAt: 0, anchors: ['a.js', 'b.js'] };
    const key = makeCompactionKey(ctx);
    assert.ok(key.length > 0);

    const state = {
      main: { status: 'writing' },
      sentinel: { context: ctx, loop: {} },
      settings: { compactNotify: true },
    };
    const visible = buildSentinelBadgeState(state, { amnesiaUiExpired: false });
    assert.equal(visible.showAmnesia, true);

    const expiredHovered = buildSentinelBadgeState(state, { amnesiaUiExpired: true, hovered: true });
    assert.equal(expiredHovered.showAmnesia, false);

    const dismissed = buildSentinelBadgeState(state, { dismissedCompactionKey: key, hovered: true });
    assert.equal(dismissed.showAmnesia, false);
  });

  it('unifies working/coding/writing on live .mavatar across all 4 skins with skin-adaptive foreground keyboard & paw overlay', () => {
    assert.equal(MAIN_SPRITE_MAP.working, 'writing.webp');
    assert.equal(MAIN_SPRITE_MAP.coding, 'writing.webp');
    assert.equal(MAIN_SPRITE_MAP.writing, 'writing.webp');
    assert.equal(STATUS_LABELS.working, '编写代码');
    assert.equal(STATUS_LABELS.coding, '编写代码');

    for (const skin of MAVATAR_SKINS) {
      const theme = getWorkPropTheme(skin);
      assert.ok(WORK_PROP_SKIN_THEMES[skin], `missing prop theme for skin ${skin}`);
      assert.ok(theme.accent && theme.glow && theme.cuff && theme.paw);
      assert.equal(resolveMavatarMode('coding'), 'working');
      assert.equal(resolveMavatarMode('working'), 'working');
      assert.equal(resolveMavatarMode('writing'), 'working');
    }

    const root = process.cwd();
    const avatarSrc = fs.readFileSync(path.join(root, 'ui/src/avatar.js'), 'utf8');
    const composerSrc = fs.readFileSync(path.join(root, 'ui/src/composer/index.js'), 'utf8');
    const desktopSrc = fs.readFileSync(path.join(root, 'ui/src/desktop.js'), 'utf8');
    const stylesSrc = fs.readFileSync(path.join(root, 'ui/src/composer/styles.js'), 'utf8');

    // Static typing-bongo hijack & HD downscale patch fully retired
    assert.doesNotMatch(desktopSrc, /MIN_DESKTOP_BONGO_WIDTH|lowResDesktopSprites|typing-bongo\.webp/);
    assert.doesNotMatch(composerSrc, /typing-bongo\.webp|gp-sprite-bongo/);
    assert.doesNotMatch(avatarSrc, /workingRhythm|0\.44s|pet-sprite-bongo|bongoRestBreath/);
    assert.doesNotMatch(stylesSrc, /gpCodingTap|0\.44s|gp-sprite-bongo|gpBongoBreath/);

    // Foreground work prop overlay wired into both Desktop & IDE Composer
    assert.match(avatarSrc, /WORK_PROP_CSS/);
    assert.match(stylesSrc, /WORK_PROP_CSS/);
    assert.match(stylesSrc, /:not\(\.gp-work-prop\)/);
    assert.match(desktopSrc, /createWorkPropOverlay/);
    assert.match(composerSrc, /createWorkPropOverlay/);
    assert.match(WORK_PROP_CSS, /\.gp-work-prop\.is-instant-hide\s*\{[^}]*transition:\s*none\s*!important/);
    assert.match(WORK_PROP_CSS, /@keyframes gpPawTapDown/);

    // Prop mode routing & instant hide during grab_nape / dragging
    assert.equal(resolveWorkPropMode('writing'), 'coding');
    assert.equal(resolveWorkPropMode('coding'), 'coding');
    assert.equal(resolveWorkPropMode('working'), 'coding');
    assert.equal(resolveWorkPropMode('idle', { isTyping: true }), 'coding');
    assert.equal(resolveWorkPropMode('reading'), 'reading');
    assert.equal(resolveWorkPropMode('searching'), 'reading');
    assert.equal(resolveWorkPropMode('browser'), 'reading');
    assert.equal(resolveWorkPropMode('thinking'), 'thinking');
    assert.equal(resolveWorkPropMode('planning'), 'thinking');
    assert.equal(resolveWorkPropMode('thinking', { isDragging: true }), 'none');
    assert.equal(resolveWorkPropMode('thinking', { headpat: true }), 'none');
    assert.equal(resolveWorkPropMode('idle'), 'none');
    assert.equal(resolveWorkPropMode('coding', { isDragging: true }), 'none');
    assert.equal(resolveWorkPropMode('reading', { isDragging: true }), 'none');
    assert.equal(resolveWorkPropMode('coding', { headpat: true }), 'none');
    assert.equal(resolveWorkPropMode('coding', { isPeeking: true }), 'none');
    assert.match(WORK_PROP_CSS, /\.gp-prop-thinking/);
    assert.match(WORK_PROP_CSS, /@keyframes gpThinkDotPulse/);
    assert.match(avatarSrc, /\.gemini-thinking\s*\{/);
    assert.match(stylesSrc, /\.gp-main\.gp-thinking\s*\{/);
  });

  it('alternates left/right paws on AI bursts & real keyboard inputPulse and settles to rest after 220ms', () => {
    let fakeNow = 1000;
    let nextTimerId = 1;
    const queue = [];
    const taps = [];
    let restCount = 0;

    const flushUntil = (target) => {
      fakeNow = target;
      while (true) {
        const nextIdx = queue.findIndex((q) => q.at <= fakeNow);
        if (nextIdx < 0) break;
        const [item] = queue.splice(nextIdx, 1);
        item.fn();
      }
    };

    const ctrl = createBongoPulseController({
      now: () => fakeNow,
      rng: () => 0.5, // 3 taps, 165ms step, 1800ms pause
      onTap: (idx, total, hand) => taps.push({ t: fakeNow, idx, total, hand }),
      onRest: () => { restCount += 1; },
      setTimer: (fn, ms) => {
        const id = nextTimerId++;
        queue.push({ id, at: fakeNow + ms, fn });
        return id;
      },
      clearTimer: (id) => {
        const i = queue.findIndex((x) => x.id === id);
        if (i >= 0) queue.splice(i, 1);
      },
    });

    assert.equal(BONGO_TIMING.restReturnMs, 220);
    assert.equal(BONGO_TIMING.pauseMinMs, 1200);
    assert.equal(BONGO_TIMING.pauseMaxMs, 2400);

    // 1. Autonomous AI coding burst: 3 alternating taps -> rest after 220ms -> 1.8s thinking pause
    ctrl.syncCodingActive(true);
    assert.equal(taps.length, 1);
    assert.equal(taps[0].hand, 'left');
    flushUntil(1165);
    flushUntil(1330);
    assert.deepEqual(taps.map((x) => x.hand), ['left', 'right', 'left']);
    assert.equal(restCount, 0);
    flushUntil(1560); // > 1330 + 220ms restReturnMs
    assert.equal(restCount, 1);
    assert.equal(ctrl.getDebugState().resting, true);

    // 2. Real keyboard sync (inputPulse): alternates paws cleanly and rests 220ms after stopping
    fakeNow = 2000;
    assert.equal(ctrl.notifyInput(), true);
    fakeNow = 2090;
    assert.equal(ctrl.notifyInput(), true);
    assert.deepEqual(taps.slice(-2).map((x) => x.hand), ['right', 'left']);
    flushUntil(2320); // > 2090 + 220ms
    assert.equal(restCount, 2);
    assert.equal(ctrl.getDebugState().resting, true);
    ctrl.stop();
  });

  it('keeps mavatar coding/reading/searching/thinking/terminal calm (3.6-4.4s breath, downward coding gaze, horizontal eye scan, 4-6s nod)', () => {
    assert.ok(FOCUS_WORK_MOTION.codingBreathPeriodSec >= 3.6 && FOCUS_WORK_MOTION.codingBreathPeriodSec <= 4.4);
    assert.ok(FOCUS_WORK_MOTION.workingBreathPeriodSec >= 3.6 && FOCUS_WORK_MOTION.workingBreathPeriodSec <= 4.4);
    assert.ok(FOCUS_WORK_MOTION.thinkingBreathPeriodSec >= 3.6 && FOCUS_WORK_MOTION.thinkingBreathPeriodSec <= 4.4);
    assert.ok(FOCUS_WORK_MOTION.nodPeriodSec >= 4.0 && FOCUS_WORK_MOTION.nodPeriodSec <= 6.0);
    assert.ok(FOCUS_WORK_MOTION.nodPitchDeg >= 1.0 && FOCUS_WORK_MOTION.nodPitchDeg <= 2.0);
    assert.ok(FOCUS_WORK_MOTION.nodTiltDeg >= 1.0 && FOCUS_WORK_MOTION.nodTiltDeg <= 2.0);

    // Coding posture looks gently downward toward foreground keyboard/screen with minimal body sway
    const codingSample = computeFocusWorkMotion(1.2, { activity: 'coding' });
    assert.ok(codingSample.gazeY < -0.1, `expected slight downward coding gaze, got ${codingSample.gazeY}`);
    assert.ok(codingSample.angleY < -1.0, `expected slight downward coding head pitch, got ${codingSample.angleY}`);

    // Reading left -> right eye scan progression within line cycle
    const scanStart = computeFocusWorkMotion(0.1, { activity: 'reading' });
    const scanMid = computeFocusWorkMotion(1.4, { activity: 'reading' });
    const scanEnd = computeFocusWorkMotion(2.6, { activity: 'reading' });
    assert.ok(scanStart.gazeX < 0, `expected left gaze at line start, got ${scanStart.gazeX}`);
    assert.ok(scanEnd.gazeX > scanMid.gazeX && scanEnd.gazeX > 0.25, 'expected smooth left-to-right reading sweep');

    // Nod pulse peaks cleanly inside [0.4s..1.5s] of nodPeriodSec and settles back afterward
    const nodPeak = computeFocusWorkMotion(0.95, { activity: 'searching' });
    const nodRest = computeFocusWorkMotion(2.8, { activity: 'searching' });
    assert.ok(Math.abs(nodPeak.angleY - nodRest.angleY) > 0.6, 'expected gentle periodic nod');

    // Calm body & arms across all focus work states
    for (const act of ['coding', 'writing', 'working', 'reading', 'searching', 'thinking', 'terminal']) {
      for (let t = 0; t <= 8.0; t += 0.25) {
        const m = computeFocusWorkMotion(t, { activity: act });
        assert.ok(Math.abs(m.bodyAngleX) <= 2.5, `${act} bodyAngleX too large: ${m.bodyAngleX}`);
        assert.ok(Math.abs(m.bodyAngleZ) <= 2.5, `${act} bodyAngleZ too large: ${m.bodyAngleZ}`);
        assert.ok(Math.abs(m.armSwingL) <= 0.05 && Math.abs(m.armSwingR) <= 0.05, `${act} arms must stay calm`);
      }
    }
  });

  it('pauses hidden WebGL2 mavatar, hides headAccessory in coding pose, honors staticFocusMode/typingSync, and guards displayMode precedence', () => {
    const root = process.cwd();
    const desktopSrc = fs.readFileSync(path.join(root, 'ui/src/desktop.js'), 'utf8');
    const composerSrc = fs.readFileSync(path.join(root, 'ui/src/composer/index.js'), 'utf8');
    const settingsSrc = fs.readFileSync(path.join(root, 'ui/src/composer/settings-panel.js'), 'utf8');
    const hubSrc = fs.readFileSync(path.join(root, 'hub/state-hub.mjs'), 'utf8');

    // 1. Hidden WebGL2 mavatar RAF paused during codingSpriteActive / powerSaveActive
    assert.match(desktopSrc, /ctrl\.setMode\(\(codingSpriteActive \|\| powerSaveActive\) \? null : effectiveMode/);
    assert.match(composerSrc, /mavatarCtrl\.setMode\(codingSpriteActive \? null : effectiveMavatarMode/);

    // 2. Head accessory instant-hidden while leaning-forward Bongo coding pose is active
    assert.match(desktopSrc, /desktopHeadAcc\.update\(\{[\s\S]*?instantHide:\s*instantHideProp \|\| codingSpriteActive/);
    assert.match(composerSrc, /composerHeadAcc\.update\(\{[\s\S]*?instantHide:\s*instantHideProp \|\| codingSpriteActive/);

    // 3. staticFocusMode suppresses composer input temp reactions
    assert.match(composerSrc, /function onComposerInput\(\)[\s\S]*?staticFocusMode\)\s*return;/);

    // 4. Hidden workProp skipped during codingSpriteActive
    assert.match(desktopSrc, /if \(!desktopCodingSpriteActive\) desktopWorkProp\.tapPaw\(hand\)/);
    assert.match(composerSrc, /if \(!composerCodingSpriteActive\) composerWorkProp\.tapPaw\(hand\)/);

    // 5. typingSync toggle immediately rerenders composer pet
    assert.match(settingsSrc, /patchSetting\('appearance',\s*\{\s*typingSync:\s*!tsOn\s*\},\s*true\)/);

    // 6. displayMode takes precedence over desktopVisible in single patch
    assert.match(hubSrc, /typeof body\.displayMode === 'undefined' && typeof body\.desktopVisible === 'boolean'/);
  });
});
