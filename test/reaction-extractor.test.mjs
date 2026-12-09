import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  extractTurnReaction,
  fitReactionLength,
  makeTurnId,
  stripReplyNoise,
  createTurnCelebrationController,
} from '../ui/src/shared/reaction-extractor.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
}

describe('reaction-extractor & turn celebration controller', () => {
  it('extracts natural Chinese conclusion sentences verbatim within 16-48 chars', () => {
    const reply = [
      '我先排查了本地缓存和连接配置。',
      '发现主要是心跳超时阈值偏短导致重连抖动。',
      '已经把超时调优到 15 秒并验证断线重连稳稳通过，这下不会再频繁闪断了。',
    ].join('\n\n');

    const reaction = extractTurnReaction(reply);
    assert.ok(reaction.length >= 16 && reaction.length <= 48, `unexpected len ${reaction.length}: ${reaction}`);
    assert.ok(reaction.includes('超时调优到 15 秒') || reaction.includes('断线重连'), reaction);
    assert.ok(!/喵|主人|任务完成啦/.test(reaction));
  });

  it('strips markdown code blocks, tables, file links/paths, and URLs before extracting conclusion', () => {
    const reply = `
### 修改说明
我更新了 [state-hub.mjs](file:///C:/Users/dzs/.gemini/config/plugins/gemini-pet/hub/state-hub.mjs#L10-L25) 和 \`ui/src/composer/index.js\`。

| 模块 | 状态 | 耗时 |
| --- | --- | --- |
| parser | pass | 12ms |
| composer | pass | 8ms |

\`\`\`js
export function demo() {
  return "should never leak into bubble";
}
\`\`\`

详细说明见 https://example.com/docs/v2 和 C:\\Users\\dzs\\secret\\notes.txt。

**全部双端字段同步已完成，本地构建和回归校验也顺利跑通。**
`;
    const cleaned = stripReplyNoise(reply);
    assert.ok(!cleaned.includes('should never leak'));
    assert.ok(!cleaned.includes('parser | pass'));
    assert.ok(!cleaned.includes('https://example.com'));
    assert.ok(!cleaned.includes('C:\\Users\\dzs'));

    const reaction = extractTurnReaction(reply);
    assert.equal(reaction, '全部双端字段同步已完成，本地构建和回归校验也顺利跑通。');
  });

  it('ignores tool execution log lines and falls back strictly to objective events when no natural prose exists', () => {
    const pureLogsReply = [
      '✓ Ran `npm test`',
      '• Edited `hub/state-hub.mjs`',
      'Viewed C:\\Users\\dzs\\.gemini\\config\\plugins\\gemini-pet\\ui\\src\\desktop.js#L1-L40',
      '```bash',
      '95/95 tests passed',
      '```',
    ].join('\n');

    const withCmd = extractTurnReaction(pureLogsReply, {
      lastCommand: 'npm test',
      toolCount: 3,
      lastWorkSummary: '正在执行测试',
    });
    assert.ok(withCmd.includes('npm test') || withCmd.includes('测试'), withCmd);
    assert.ok(!/喵|主人|大活收工/.test(withCmd));

    const emptyReplyWithTools = extractTurnReaction('', { toolCount: 4 });
    assert.equal(emptyReplyWithTools, '本轮已完成 4 次工具操作');
  });

  it('smartly truncates overly long sentences at natural clause boundaries within 48 chars', () => {
    const longSentence = '已经排查并重构了渲染管线中的冗余状态同步逻辑，同时修复了桌面端与内嵌端在断线重连后重复弹窗的历史遗留问题，现在双端都能丝滑同步展示。';
    const fitted = fitReactionLength(longSentence, 48);
    assert.ok(fitted.length <= 48, `too long: ${fitted.length}`);
    assert.ok(fitted.length >= 16, `too short: ${fitted.length}`);
    assert.ok(fitted.endsWith('。') || fitted.endsWith('…'));

    const viaExtract = extractTurnReaction(longSentence);
    assert.ok(viaExtract.length <= 48 && viaExtract.length >= 16);
  });

  it('deduplicates same turnId across reconnects, pauses on hover, auto-fades at 7s, and dismisses on click', () => {
    let now = 1_000_000;
    let changes = 0;
    const storage = createMemoryStorage();
    const turnId = makeTurnId('conv-1', 123456, '已经修好重连问题啦');
    assert.equal(turnId, makeTurnId('conv-1', 123456, '已经修好重连问题啦'));

    const ctrl = createTurnCelebrationController({
      autoHideMs: 7000,
      storage,
      nowFn: () => now,
      onChange: () => { changes++; },
    });

    const first = ctrl.sync({
      status: 'celebrating',
      turnId,
      reactionText: '已经修好重连问题啦，现在不会再反复弹窗。',
    });
    assert.equal(first.visible, true);
    assert.equal(first.text, '已经修好重连问题啦，现在不会再反复弹窗。');

    // Simulate SSE reconnect / page reload with same storage and same turnId -> must NOT re-celebrate
    const reconnectedCtrl = createTurnCelebrationController({
      autoHideMs: 7000,
      storage,
      nowFn: () => now,
    });
    const reconnected = reconnectedCtrl.sync({
      status: 'celebrating',
      turnId,
      reactionText: '已经修好重连问题啦，现在不会再反复弹窗。',
    });
    assert.equal(reconnected.visible, false);
    assert.equal(reconnected.deduped, true);
    reconnectedCtrl.dispose();

    // Hover pauses expiration even past 7000ms
    now += 4000;
    ctrl.setHover(true);
    now += 10000;
    const whileHovered = ctrl.sync({
      status: 'celebrating',
      turnId,
      reactionText: '已经修好重连问题啦，现在不会再反复弹窗。',
    });
    assert.equal(whileHovered.visible, true);

    // Leaving hover resumes remaining ~3000ms; after 3500ms it expires cleanly
    ctrl.setHover(false);
    now += 3500;
    const afterExpire = ctrl.sync({
      status: 'celebrating',
      turnId,
      reactionText: '已经修好重连问题啦，现在不会再反复弹窗。',
    });
    assert.equal(afterExpire.visible, false);
    ctrl.dispose();

    // New turnId celebrates again and can be dismissed immediately on click
    const turnId2 = makeTurnId('conv-1', 200000, '第二轮测试也通过了');
    const ctrl2 = createTurnCelebrationController({
      autoHideMs: 7000,
      storage,
      nowFn: () => now,
      onChange: () => { changes++; },
    });
    const second = ctrl2.sync({
      status: 'celebrating',
      turnId: turnId2,
      reactionText: '第二轮测试也通过了，构建完全干净。',
    });
    assert.equal(second.visible, true);
    assert.equal(ctrl2.dismiss(), true);
    assert.equal(ctrl2.isActive(), false);
    assert.ok(changes >= 1);
    ctrl2.dispose();
  });
});
