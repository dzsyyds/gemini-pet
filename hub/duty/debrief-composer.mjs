/**
 * Rule-based zero-LLM one-sentence debrief composer (<= 45 Chinese chars).
 * Priority: P0 (loopAlerts) -> P1 (testsFailed) -> P2 (mobile/compactions) -> P3 (tasks/testsPassed) -> P4 (null).
 */

function cap45(text) {
  const s = String(text || '').trim();
  if (!s) return null;
  return s.length <= 45 ? s : `${s.slice(0, 44)}…`;
}

export function composeDebrief(ledger) {
  const c = ledger?.counts || {};
  const loopAlerts = Number(c.loopAlerts || 0);
  const testsFailed = Number(c.testsFailed || 0);
  const mobileApproved = Number(c.mobileApproved || 0);
  const mobileDenied = Number(c.mobileDenied || 0);
  const compactions = Number(c.compactions || 0);
  const tasksDone = Number(c.tasksDone || 0);
  const testsPassed = Number(c.testsPassed || 0);

  // P0: Loop alerts
  if (loopAlerts > 0) {
    const extra = testsFailed > 0 ? `，另有 ${testsFailed} 项测试失败` : '';
    return {
      say: cap45(`离座期间触发 ${loopAlerts} 次死循环告警${extra}，已保留现场`),
      severity: 'alert',
    };
  }

  // P1: Failed tests
  if (testsFailed > 0) {
    const passPart = testsPassed > 0 ? `（${testsPassed} 项通过）` : '';
    return {
      say: cap45(`离座期间跑了测试，${testsFailed} 项失败待处理${passPart}`),
      severity: 'warn',
    };
  }

  // P2: Remote approvals / denials or context compactions
  if (mobileApproved > 0 || mobileDenied > 0 || compactions > 0) {
    const parts = [];
    if (mobileApproved > 0) parts.push(`远程放行 ${mobileApproved} 次`);
    if (mobileDenied > 0) parts.push(`拒绝 ${mobileDenied} 次`);
    if (compactions > 0) parts.push(`上下文压缩 ${compactions} 次`);
    if (tasksDone > 0) parts.push(`完成 ${tasksDone} 轮`);
    return {
      say: cap45(`离座期间${parts.join('，')}`),
      severity: 'info',
    };
  }

  // P3: Normal tasks / passed tests
  if (tasksDone > 0 || testsPassed > 0) {
    const parts = [];
    if (tasksDone > 0) parts.push(`完成 ${tasksDone} 轮任务`);
    if (testsPassed > 0) parts.push(`${testsPassed} 次测试通过`);
    return {
      say: cap45(`离座期间${parts.join('，')}，一切顺利`),
      severity: 'ok',
    };
  }

  // P4: Nothing happened — stay quiet
  return {
    say: null,
    severity: 'quiet',
  };
}
