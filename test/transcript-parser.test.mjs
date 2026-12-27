import { describe, it, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  unquoteArg,
  shortBase,
  cleanUserInput,
  fileUriToPath,
  describeTool,
  formatTokensShort,
  buildTurnTokenReport,
  parseTranscriptIncremental,
} from '../hub/transcript-parser.mjs';

const tempFiles = [];

after(() => {
  for (const f of tempFiles) {
    try {
      fs.rmSync(f, { force: true });
    } catch {}
  }
});

describe('transcript-parser helpers', () => {
  it('unquoteArg & shortBase handle quoted strings and Windows/POSIX paths', () => {
    assert.equal(unquoteArg('"hello world"'), 'hello world');
    assert.equal(unquoteArg(null), '');
    assert.equal(shortBase(JSON.stringify('C:\\Users\\demo\\src\\app.mjs')), 'app.mjs');
    assert.equal(shortBase('/tmp/foo/bar.ts'), 'bar.ts');
  });

  it('fileUriToPath converts file URIs cleanly', () => {
    assert.equal(fileUriToPath('file:///c%3A/Users/demo/log.jsonl'), 'c:\\Users\\demo\\log.jsonl');
    assert.equal(fileUriToPath('file:///var/log/test.jsonl'), '/var/log/test.jsonl');
  });

  it('cleanUserInput extracts <USER_REQUEST>, normalizes whitespace, and truncates long text', () => {
    assert.equal(
      cleanUserInput('prefix\n<USER_REQUEST>\n  hello   world \n</USER_REQUEST>\nsuffix'),
      'hello world'
    );
    const longText = '这是一个超过四十八个字符的测试输入文本，用来验证截断逻辑是否会在结尾正确加上省略号，避免状态气泡撑爆屏幕';
    const cleaned = cleanUserInput(`<USER_REQUEST>${longText}</USER_REQUEST>`);
    assert.equal(cleaned.length, 49);
    assert.ok(cleaned.endsWith('…'));
  });

  it('describeTool maps known tools and falls back gracefully', () => {
    assert.deepEqual(describeTool('read_file', { Path: 'a/b/foo.mjs' }), {
      status: 'reading',
      text: '正在阅读 foo.mjs',
    });
    assert.deepEqual(describeTool('edit_file', { TargetFile: 'hub/state-hub.mjs' }), {
      status: 'writing',
      text: '正在编写 state-hub.mjs',
    });
    assert.deepEqual(describeTool('run_command', { toolSummary: 'npm test' }), {
      status: 'terminal',
      text: '正在执行：npm test',
    });
    assert.deepEqual(describeTool('search_web', { query: 'webview2 dpi' }), {
      status: 'searching',
      text: '正在检索：webview2 dpi',
    });
    assert.deepEqual(describeTool('invoke_subagent', { Role: 'Code Reviewer' }), {
      status: 'delegating',
      text: '正在派发子代理：Code Reviewer',
    });
    assert.deepEqual(describeTool('ask_question', {}), {
      status: 'waiting',
      text: '正在等你选择或回答问题呀~',
    });
    assert.deepEqual(describeTool('call_mcp_tool', { ToolName: 'configure_gemini_pet' }), {
      status: 'writing',
      text: '正在调用 MCP 工具：configure_gemini_pet',
    });
    assert.deepEqual(describeTool('custom_plugin_tool', {}), {
      status: 'writing',
      text: '正在执行 custom_plugin_tool…',
    });
    assert.equal(describeTool('', {}), null);
  });

  it('formatTokensShort and buildTurnTokenReport format token totals correctly', () => {
    assert.equal(formatTokensShort(0), '0');
    assert.equal(formatTokensShort(999), '999');
    assert.equal(formatTokensShort(1500), '1.5k');
    assert.equal(formatTokensShort(1200000), '1.2M');

    assert.equal(buildTurnTokenReport({ turnInputTokens: 0, turnOutputTokens: 0 }), '');
    const rep = buildTurnTokenReport({
      turnInputTokens: 4200,
      turnOutputTokens: 800,
      turnCacheReadTokens: 120000,
    });
    assert.ok(rep.startsWith('📊 本轮耗 5k tok'));
    assert.ok(rep.includes('输出 800'));
    assert.ok(rep.includes('新输入 4.2k'));
    assert.ok(rep.includes('缓存 120k'));
  });
});

describe('parseTranscriptIncremental', () => {
  function makeHarness(transcriptPath) {
    const conversations = new Map();
    const stats = { toolCalls: 0, subagentsSpawned: 0 };
    const settings = { tokenReport: true, praiseMode: true };
    const getOrCreateConv = (id, defaults = {}) => {
      let c = conversations.get(id);
      if (!c) {
        c = {
          id,
          parentId: defaults.parentId || null,
          role: defaults.role || 'Gemini 娘',
          typeName: defaults.typeName || 'main',
          status: 'idle',
          actionText: '',
          lastWorkSummary: '',
          praiseLine: '',
          lastPrompt: '',
          modelName: '',
          transcriptPath: defaults.transcriptPath || '',
          transcriptOffset: 0,
          pendingSubagentMeta: [],
          completedByParent: false,
          turnToolCount: 0,
          turnInputTokens: 0,
          turnCacheReadTokens: 0,
          turnOutputTokens: 0,
          turnLlmCalls: 0,
          lastTurnTokenReport: '',
          pendingToolName: '',
          pendingToolSince: 0,
          active: false,
          updatedAt: 0,
          lastActivityAt: 0,
        };
        conversations.set(id, c);
      }
      return c;
    };

    const mainConv = getOrCreateConv('main-conv-1', { transcriptPath });
    let activeMain = null;
    let statsSaved = 0;
    const compactEvents = [];

    const parse = (now = Date.now()) =>
      parseTranscriptIncremental(mainConv, {
        conversations,
        stats,
        settings,
        getOrCreateConv,
        formatSwarmPraise: (sub) => `辛苦 @${sub.role}~`,
        saveStats: () => {
          statsSaved += 1;
        },
        onCompact: (_c, info) => {
          compactEvents.push(info);
        },
        onActiveMain: (id) => {
          activeMain = id;
        },
        nowMs: () => now,
      });

    return {
      conversations,
      stats,
      mainConv,
      parse,
      getActiveMain: () => activeMain,
      getStatsSaved: () => statsSaved,
      compactEvents,
    };
  }

  it('handles USER_INPUT reset, PLANNER_RESPONSE token sums, tool calls, and partial lines safely', () => {
    const tmpFile = path.join(os.tmpdir(), `gp-parser-test-${process.pid}-${Date.now()}.jsonl`);
    tempFiles.push(tmpFile);
    fs.writeFileSync(tmpFile, '', 'utf8');

    const h = makeHarness(tmpFile);
    const now = Date.now();
    const ts = new Date(now - 1000).toISOString();

    // First write USER_INPUT + incomplete PLANNER_RESPONSE (no trailing newline)
    const line1 = JSON.stringify({
      type: 'USER_INPUT',
      created_at: ts,
      content: '<USER_REQUEST>检查安全漏洞</USER_REQUEST>',
    });
    const fullLine2 = JSON.stringify({
      type: 'PLANNER_RESPONSE',
      created_at: ts,
      model: 'gemini-2.5-pro',
      input_tokens: 1200,
      cache_read_tokens: 5000,
      output_tokens: 300,
      tool_calls: [{ name: 'read_file', args: { Path: 'hub/state-hub.mjs' } }],
    });
    const halfLine2 = fullLine2.slice(0, 25);

    fs.appendFileSync(tmpFile, line1 + '\n' + halfLine2, 'utf8');
    assert.equal(h.parse(now), true);
    assert.equal(h.getActiveMain(), 'main-conv-1');
    assert.equal(h.mainConv.status, 'thinking');
    assert.equal(h.mainConv.lastPrompt, '检查安全漏洞');
    // transcriptOffset must stop right after line1 + '\n', NOT consume halfLine2
    assert.equal(h.mainConv.transcriptOffset, Buffer.byteLength(line1 + '\n', 'utf8'));

    // Re-parse without completing line2 -> nothing changes
    assert.equal(h.parse(now), false);

    // Append rest of line2 + newline (simulates non-initial catchup)
    fs.appendFileSync(tmpFile, fullLine2.slice(25) + '\n', 'utf8');
    assert.equal(h.parse(now), true);
    assert.equal(h.mainConv.modelName, 'gemini-2.5-pro');
    assert.equal(h.mainConv.status, 'reading');
    assert.equal(h.mainConv.actionText, '正在阅读 state-hub.mjs');
    assert.equal(h.mainConv.turnInputTokens, 1200);
    assert.equal(h.mainConv.turnOutputTokens, 300);
    assert.equal(h.mainConv.turnCacheReadTokens, 5000);
    assert.equal(h.stats.toolCalls, 1);
    assert.ok(h.getStatsSaved() >= 1);

    // Append final text PLANNER_RESPONSE -> celebrating + token report
    const line3 = JSON.stringify({
      type: 'PLANNER_RESPONSE',
      created_at: ts,
      input_tokens: 800,
      output_tokens: 200,
      content: '已核对完成。',
    });
    fs.appendFileSync(tmpFile, line3 + '\n', 'utf8');
    assert.equal(h.parse(now), true);
    assert.equal(h.mainConv.active, false);
    assert.equal(h.mainConv.status, 'celebrating');
    assert.equal(h.mainConv.turnInputTokens, 2000);
    assert.equal(h.mainConv.turnOutputTokens, 500);
    assert.ok(h.mainConv.lastTurnTokenReport.includes('2.5k tok'));
    assert.ok(h.mainConv.actionText.includes('📊 本轮耗 2.5k tok'));

    // New USER_INPUT resets turn token counters
    const line4 = JSON.stringify({
      type: 'USER_INPUT',
      created_at: ts,
      content: '<USER_REQUEST>下一轮任务</USER_REQUEST>',
    });
    fs.appendFileSync(tmpFile, line4 + '\n', 'utf8');
    assert.equal(h.parse(now), true);
    assert.equal(h.mainConv.turnInputTokens, 0);
    assert.equal(h.mainConv.turnOutputTokens, 0);
    assert.equal(h.mainConv.turnCacheReadTokens, 0);
    assert.equal(h.mainConv.lastTurnTokenReport, '');
  });

  it('tracks subagent spawn and completion praise lifecycle', () => {
    const tmpFile = path.join(os.tmpdir(), `gp-subagent-test-${process.pid}-${Date.now()}.jsonl`);
    tempFiles.push(tmpFile);
    fs.writeFileSync(tmpFile, '', 'utf8');

    const h = makeHarness(tmpFile);
    const now = Date.now();
    const ts = new Date(now - 500).toISOString();
    const subId = '11111111-2222-3333-4444-555555555555';

    // Seed initial line so follow-up lines are not treated as initial catchup
    fs.appendFileSync(
      tmpFile,
      JSON.stringify({ type: 'USER_INPUT', created_at: ts, content: '<USER_REQUEST>派发子代理</USER_REQUEST>' }) + '\n',
      'utf8'
    );
    h.parse(now);

    const invokeLine = JSON.stringify({
      type: 'PLANNER_RESPONSE',
      created_at: ts,
      tool_calls: [{ name: 'invoke_subagent', args: { Role: 'UI Fixer', TypeName: 'self' } }],
    });
    const spawnedLine = JSON.stringify({
      type: 'GENERIC',
      created_at: ts,
      content: `Created the following subagent:\n{"conversationId": "${subId}", "logAbsoluteUri": "file:///c%3A/temp/sub.jsonl"}`,
    });
    fs.appendFileSync(tmpFile, invokeLine + '\n' + spawnedLine + '\n', 'utf8');
    assert.equal(h.parse(now), true);

    const subConv = h.conversations.get(subId);
    assert.ok(subConv, 'subagent conversation should be registered');
    assert.equal(subConv.parentId, 'main-conv-1');
    assert.equal(subConv.role, 'UI Fixer');
    assert.equal(subConv.status, 'thinking');
    assert.equal(h.stats.subagentsSpawned, 1);

    const sysDoneLine = JSON.stringify({
      type: 'SYSTEM_MESSAGE',
      created_at: ts,
      content: `Subagent message received sender=${subId} status=completed`,
    });
    fs.appendFileSync(tmpFile, sysDoneLine + '\n', 'utf8');
    assert.equal(h.parse(now), true);

    assert.equal(subConv.completedByParent, true);
    assert.equal(subConv.status, 'praised');
    assert.equal(subConv.active, false);
    assert.equal(h.mainConv.status, 'praising');
    assert.equal(h.mainConv.praiseLine, '辛苦 @UI Fixer~');
  });

  it('detects live auto-compact events strictly without false positives or initial catchup triggers', () => {
    const tmpFile = path.join(os.tmpdir(), `gp-compact-test-${process.pid}-${Date.now()}.jsonl`);
    tempFiles.push(tmpFile);

    const now = Date.now();
    const ts = new Date(now - 500).toISOString();

    // 1. Initial catchup containing an old checkpoint -> must NOT trigger onCompact
    fs.writeFileSync(
      tmpFile,
      JSON.stringify({ type: 'CHECKPOINT', created_at: ts, tokens_before: 180000, tokens_after: 24000 }) + '\n',
      'utf8'
    );
    const h = makeHarness(tmpFile);
    assert.equal(h.parse(now), true);
    assert.equal(h.compactEvents.length, 0);

    // 2. Casual text mentioning "compact" or "压缩" in GENERIC/PLANNER_RESPONSE -> must NOT trigger
    const casualLines = [
      JSON.stringify({ type: 'GENERIC', created_at: ts, content: '请帮我写一个 compact 数组压缩函数' }),
      JSON.stringify({ type: 'SYSTEM_MESSAGE', created_at: ts, content: '<USER_REQUEST>auto-compact test</USER_REQUEST>' }),
    ].join('\n') + '\n';
    fs.appendFileSync(tmpFile, casualLines, 'utf8');
    h.parse(now);
    assert.equal(h.compactEvents.length, 0);

    // 3. Real-time structured CONTEXT_COMPACT -> triggers once with token summary, dedupes identical sig
    const realCompact = JSON.stringify({
      type: 'CONTEXT_COMPACT',
      created_at: ts,
      tokens_before: 240000,
      tokens_after: 32000,
    });
    fs.appendFileSync(tmpFile, realCompact + '\n' + realCompact + '\n', 'utf8');
    assert.equal(h.parse(now), true);
    assert.equal(h.compactEvents.length, 1);
    assert.match(h.compactEvents[0].summary, /240k.*32k/);
  });

  it('ignores exit_plan_mode, handles edit_file RequestFeedback, and marks ask_question non-quick-reply', () => {
    const tmpFile = path.join(os.tmpdir(), `gp-feedback-test-${process.pid}-${Date.now()}.jsonl`);
    tempFiles.push(tmpFile);
    fs.writeFileSync(tmpFile, '', 'utf8');

    const now = Date.now();
    const ts = new Date(now - 500).toISOString();
    const planCalls = [];
    const conversations = new Map();
    const conv = {
      id: 'fb-conv-1',
      parentId: null,
      role: 'Gemini 娘',
      typeName: 'main',
      status: 'idle',
      actionText: '',
      lastWorkSummary: '',
      praiseLine: '',
      lastPrompt: '',
      modelName: '',
      transcriptPath: tmpFile,
      transcriptOffset: 0,
      pendingSubagentMeta: [],
      completedByParent: false,
      turnToolCount: 0,
      active: false,
      updatedAt: 0,
      lastActivityAt: 0,
    };
    conversations.set(conv.id, conv);

    const run = () =>
      parseTranscriptIncremental(conv, {
        conversations,
        stats: { toolCalls: 0, subagentsSpawned: 0 },
        settings: { tokenReport: true },
        getOrCreateConv: (id) => conversations.get(id),
        formatSwarmPraise: () => '',
        onPlanReview: (_c, summary, meta) => planCalls.push({ summary, meta }),
        nowMs: () => now,
      });

    fs.appendFileSync(
      tmpFile,
      JSON.stringify({
        type: 'PLANNER_RESPONSE',
        created_at: ts,
        tool_calls: [{ name: 'exit_plan_mode', args: { plan: 'step 1' } }],
      }) + '\n',
      'utf8'
    );
    run();
    assert.equal(planCalls.length, 0);

    fs.appendFileSync(
      tmpFile,
      JSON.stringify({
        type: 'PLANNER_RESPONSE',
        created_at: ts,
        tool_calls: [{
          name: 'edit_file',
          args: { Path: 'plan.md', ArtifactMetadata: { RequestFeedback: true } },
        }],
      }) + '\n',
      'utf8'
    );
    run();
    assert.equal(planCalls.length, 1);
    assert.equal(planCalls[0].meta.subtype, 'artifact_plan');
    assert.equal(planCalls[0].meta.allowQuickReply, true);

    fs.appendFileSync(
      tmpFile,
      JSON.stringify({
        type: 'PLANNER_RESPONSE',
        created_at: ts,
        tool_calls: [{ name: 'ask_question', args: { questions: [] } }],
      }) + '\n',
      'utf8'
    );
    run();
    assert.equal(planCalls.length, 2);
    assert.equal(planCalls[1].meta.subtype, 'question');
    assert.equal(planCalls[1].meta.allowQuickReply, false);
  });
});
