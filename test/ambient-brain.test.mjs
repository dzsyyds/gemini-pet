import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_AMBIENT_DAILY_CAP,
  bigramJaccard,
  createAmbientBrain,
  mergeMemoryFactsLru,
  parseAmbientJson,
  resolveVisionApiKey,
} from '../hub/ambient-brain.mjs';
import { resolveProxyUrl } from '../hub/proxy-fetch.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HUB_PATH = path.resolve(__dirname, '..', 'hub', 'state-hub.mjs');

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on('error', reject);
  });
}

async function waitForHealth(port, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/health`);
      if (r.ok) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 80));
  }
  throw new Error('hub_health_timeout');
}

describe('ambient-brain core state machine & guardrails', () => {
  it('parses compact JSON, fenced JSON, explicit say:null silence, and truncates chips', () => {
    const ok = parseAmbientJson('```json\n{"say":"刚打完一局回来手感热乎吧喵~","mood":"happy","chips":[{"label":"赢了一把超爽的啊","intent":"win"},{"label":"先歇会","intent":"rest"},{"label":"多余的第三个","intent":"extra"}],"mem":"喜欢写代码间隙玩FPS"}\n```');
    assert.equal(ok.silent, false);
    assert.equal(ok.mood, 'happy');
    assert.equal(ok.chips.length, 2);
    assert.ok(ok.chips[0].label.length <= 10);
    assert.equal(ok.mem, '喜欢写代码间隙玩FPS');

    const silent = parseAmbientJson('{"say": null, "mood": "idle", "chips": []}');
    assert.equal(silent.silent, true);
    assert.equal(silent.say, null);

    assert.equal(parseAmbientJson('not valid json at all'), null);
  });

  it('enforces whitelist, global/event cooldowns, active-chat silence, ignore backoff, and chip bypass', async () => {
    let now = 1_700_000_000_000;
    const settings = {
      ambientAiEnabled: true,
      ambientCooldown: 'normal', // 180s
      ambientDailyCap: 40,
      tonePreset: 'catgirl',
      chatProvider: { protocol: 'gemini', apiKey: '', model: 'gemini-flash-lite-latest' },
    };
    const brain = createAmbientBrain({
      getSettings: () => settings,
      getSensory: () => ({ hasPendingApproval: false, affinity: { label: 'Lv.2' } }),
      getMemory: () => ({ facts: [] }),
      env: {},
      nowFn: () => now,
    });

    // Reject non-whitelisted micro-event
    const bad = await brain.trigger('mouse_hover');
    assert.equal(bad.triggered, false);
    assert.equal(bad.reason, 'not_whitelisted');

    // First valid inflection succeeds via offline fallback
    const first = await brain.trigger('game_exit', { processName: 'cs2.exe', minutes: 25 });
    assert.equal(first.triggered, true);
    assert.equal(first.reason, 'offline_fallback');
    assert.ok(first.bubble.text.includes('cs2'));

    // Immediately blocked by global cooldown
    const blockedGlobal = await brain.trigger('afk_return', { minutes: 15 });
    assert.equal(blockedGlobal.triggered, false);
    assert.equal(blockedGlobal.reason, 'global_cooldown');

    // Chip follow-up bypasses global cooldown
    const chipRes = await brain.handleChipClick({
      utteranceId: first.bubble.id,
      chipLabel: '刚赢一把爽',
      chipIntent: 'game_win',
    });
    assert.equal(chipRes.triggered, true);
    assert.ok(chipRes.bubble.text.includes('刚赢一把爽'));

    // Active manual chat enforces 120s silence
    brain.noteUserChat(now);
    now += 60_000;
    const chatBlocked = await brain.trigger('afk_return', { minutes: 12 });
    assert.equal(chatBlocked.triggered, false);
    assert.equal(chatBlocked.reason, 'active_chat_silence');

    // After 181s (global cooldown passed), simulate 3 ignores -> adaptive backoff (180s * 1.5 = 270s)
    now += 130_000;
    const third = await brain.trigger('afk_return', { minutes: 12 });
    assert.equal(third.triggered, true);
    brain.dismissBubble(third.bubble.id, { userIgnored: true });
    // Trigger 2 more ignores via chips/dismiss to reach streak 3
    now += 200_000;
    const fourth = await brain.trigger('coding_marathon', { minutes: 45 });
    brain.dismissBubble(fourth.bubble.id, { userIgnored: true });
    now += 200_000;
    const fifth = await brain.trigger('error_streak', { summary: 'TypeError' });
    brain.dismissBubble(fifth.bubble.id, { userIgnored: true });
    assert.equal(brain.getStats(now).ignoredStreak, 3);

    // 200s is > 180s base cooldown, but < 270s adaptive backoff!
    now += 200_000;
    const backedOff = await brain.trigger('long_turn_done', { summary: '重构完成' });
    assert.equal(backedOff.triggered, false);
    assert.equal(backedOff.reason, 'global_cooldown');
  });

  it('enforces daily LLM call cap, cross-day reset, gen preemption, and Jaccard dedup', async () => {
    let now = new Date('2026-11-29T10:00:00').getTime();
    let callCount = 0;
    const settings = {
      ambientAiEnabled: true,
      ambientCooldown: 'lively', // 90s
      ambientDailyCap: 2,
      tonePreset: 'catgirl',
      chatProvider: { protocol: 'gemini', apiKey: 'AIzaSyTestOnly', model: 'gemini-flash-lite-latest' },
    };

    const brain = createAmbientBrain({
      getSettings: () => settings,
      getSensory: () => ({ hasPendingApproval: false }),
      getMemory: () => ({ facts: [] }),
      env: {},
      nowFn: () => now,
      fetchImpl: async () => {
        callCount++;
        const replyText = callCount === 1
          ? '刚修完连环报错辛苦啦，喝口水喘口气喵~'
          : callCount === 2
          ? '刚修完连环报错辛苦啦，喝口水喘口气喵！' // near-duplicate
          : '跨天重启能量满格，今天继续加油写代码喵✦';
        return {
          ok: true,
          status: 200,
          json: async () => ({
            candidates: [{ content: { parts: [{ text: JSON.stringify({ say: replyText, mood: 'happy', chips: [] }) }] } }],
          }),
        };
      },
    });

    const r1 = await brain.trigger('error_streak', { summary: 'build failed' });
    assert.equal(r1.triggered, true);
    assert.equal(r1.reason, 'llm_ok');
    assert.equal(brain.getStats(now).todayCalls, 1);

    // Call #2 returns near-duplicate -> suppressed by Jaccard dedup, still counts toward daily cap
    now += 100_000;
    const r2 = await brain.trigger('long_turn_done', { summary: 'done' });
    assert.equal(r2.triggered, false);
    assert.equal(r2.reason, 'duplicate_suppressed');
    assert.equal(brain.getStats(now).todayCalls, 2);

    // Call #3 hits dailyCap=2 -> falls back locally without calling LLM
    now += 100_000;
    const r3 = await brain.trigger('afk_return', { minutes: 15 });
    assert.equal(r3.triggered, true);
    assert.equal(r3.reason, 'daily_cap_fallback');
    assert.equal(callCount, 2);

    // Cross-day reset -> LLM unlocked again
    now = new Date('2026-11-30T09:00:00').getTime();
    const r4 = await brain.trigger('game_exit', { processName: 'cs2.exe', minutes: 20 });
    assert.equal(r4.triggered, true);
    assert.equal(r4.reason, 'llm_ok');
    assert.equal(callCount, 3);
    assert.equal(brain.getStats(now).todayCalls, 1);
  });

  it('drops stale in-flight LLM response when preempted by higher-priority reflex (gen mismatch)', async () => {
    let releaseFetch;
    const brain = createAmbientBrain({
      getSettings: () => ({
        ambientAiEnabled: true,
        ambientCooldown: 'lively',
        ambientDailyCap: 40,
        chatProvider: { protocol: 'gemini', apiKey: 'AIzaSyTestOnly', model: 'gemini-flash-lite-latest' },
      }),
      getSensory: () => ({ hasPendingApproval: false }),
      getMemory: () => ({ facts: [] }),
      env: {},
      fetchImpl: () => new Promise((resolve) => { releaseFetch = resolve; }),
    });

    const pending = brain.trigger('afk_return', { minutes: 15 });
    // User starts dragging pet while LLM is still in flight
    brain.preempt('drag');
    releaseFetch({
      ok: true,
      status: 200,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: JSON.stringify({ say: '过期的话不该冒出来', mood: 'happy' }) }] } }],
      }),
    });
    const res = await pending;
    assert.equal(res.triggered, false);
    assert.equal(res.reason, 'stale_gen');
    assert.equal(brain.getActiveBubble(), null);
  });

  it('deduplicates and evicts memory facts by LRU at maxFacts cap', () => {
    assert.ok(bigramJaccard('喜欢熬夜写代码喝冰美式', '喜欢熬夜写代码喝冰美式喵') >= 0.8);
    let facts = [];
    for (let i = 1; i <= 32; i++) {
      const m = mergeMemoryFactsLru(facts, [`第${i}条独立习惯记录样本${i * 7}`], { maxFacts: 30, now: 1000 + i * 10 });
      facts = m.facts;
    }
    assert.equal(facts.length, 30);
    // Oldest entries (1 and 2) should be evicted
    assert.ok(!facts.some((f) => f.text.startsWith('第1条')));
    assert.ok(!facts.some((f) => f.text.startsWith('第2条')));
  });

  it('resolves /vision API key fallback to settings.chatProvider.apiKey, routes via proxy, and defaults dailyCap to 80', () => {
    assert.equal(DEFAULT_AMBIENT_DAILY_CAP, 80);
    assert.equal(
      resolveVisionApiKey({ chatProvider: { protocol: 'gemini', apiKey: 'AIzaSettingsKey' } }, { GEMINI_API_KEY: 'AIzaEnvKey' }),
      'AIzaEnvKey'
    );
    assert.equal(
      resolveVisionApiKey({ chatProvider: { protocol: 'gemini', apiKey: 'AIzaSettingsKey' } }, {}),
      'AIzaSettingsKey'
    );
    assert.equal(
      resolveVisionApiKey({ chatProvider: { protocol: 'openai', apiKey: 'sk-openai' } }, {}),
      ''
    );

    const visionUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent';
    assert.equal(
      resolveProxyUrl(visionUrl, {}, { platform: 'win32', readWinProxy: () => ({ enabled: true, server: '127.0.0.1:7897' }) }),
      'http://127.0.0.1:7897'
    );

    const brain = createAmbientBrain({
      getSettings: () => ({ ambientAiEnabled: true }),
      getSensory: () => ({}),
      getMemory: () => ({ facts: [] }),
      env: {},
    });
    assert.equal(brain.getStats().dailyCap, 80);
  });
});

describe('state-hub /scene-event & /ambient/* HTTP integration & auth', () => {
  let hubProc = null;
  let hubPort = 0;
  let tmpDir = '';
  let hubToken = '';

  before(async () => {
    hubPort = await getFreePort();
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-amb-hub-'));
    hubProc = spawn(process.execPath, [HUB_PATH, `--data-dir=${tmpDir}`], {
      env: {
        ...process.env,
        GEMINI_PET_PORT: String(hubPort),
        GEMINI_PET_DISABLE_CDP: '1',
        GEMINI_API_KEY: '',
        GOOGLE_API_KEY: '',
      },
      stdio: 'ignore',
    });
    await waitForHealth(hubPort);
    hubToken = fs.readFileSync(path.join(tmpDir, 'hub.token'), 'utf8').trim();
  });

  after(() => {
    if (hubProc) { try { hubProc.kill(); } catch {} }
    if (tmpDir) { try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {} }
  });

  it('enforces token/Origin auth and exposes ambientBubble via /scene-event, /ambient/chip, and /ambient/dismiss', async () => {
    const unauth = await fetch(`http://127.0.0.1:${hubPort}/scene-event`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ event: 'game_exit', processName: 'cs2.exe', minutes: 15 }),
    });
    assert.equal(unauth.status, 401);

    const evilOrigin = await fetch(`http://127.0.0.1:${hubPort}/ambient/chip`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'https://evil.example',
        'x-gemini-pet-token': hubToken,
      },
      body: JSON.stringify({ chipLabel: '刚赢一把' }),
    });
    assert.equal(evilOrigin.status, 403);

    const sceneRes = await fetch(`http://127.0.0.1:${hubPort}/scene-event`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ event: 'game_exit', processName: 'cs2.exe', minutes: 18 }),
    });
    assert.equal(sceneRes.status, 200);
    const sceneJson = await sceneRes.json();
    assert.equal(sceneJson.ok, true);
    assert.equal(sceneJson.triggered, true);
    assert.ok(sceneJson.bubble.id);

    const stateRes = await fetch(`http://127.0.0.1:${hubPort}/state`, {
      headers: { 'x-gemini-pet-token': hubToken },
    });
    const snap = await stateRes.json();
    assert.equal(snap.ambientBubble?.id, sceneJson.bubble.id);

    const chipRes = await fetch(`http://127.0.0.1:${hubPort}/ambient/chip`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ utteranceId: sceneJson.bubble.id, chipLabel: '刚赢一把爽', chipIntent: 'game_win' }),
    });
    assert.equal(chipRes.status, 200);
    const chipJson = await chipRes.json();
    assert.equal(chipJson.triggered, true);

    const disRes = await fetch(`http://127.0.0.1:${hubPort}/ambient/dismiss`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ id: chipJson.bubble.id, userIgnored: true }),
    });
    assert.equal(disRes.status, 200);
    const disJson = await disRes.json();
    assert.equal(disJson.dismissed, true);
  });
});
