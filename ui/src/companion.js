export const ACTIVITY_RANGES = {
  quiet: [75000, 140000],
  normal: [35000, 65000],
  lively: [18000, 32000],
};

export function getNextAmbientDelayMs(activity = 'normal', rng = Math.random) {
  const range = ACTIVITY_RANGES[activity] || ACTIVITY_RANGES.normal;
  const [minMs, maxMs] = range;
  const r = Math.max(0, Math.min(0.999999, Number(rng())));
  return Math.round(minMs + r * (maxMs - minMs));
}

export function canTriggerAmbient(ctx = {}) {
  if (!ctx || typeof ctx !== 'object') return false;
  if (ctx.isDragging) return false;
  if (ctx.isDropping) return false;
  if (ctx.isSleeping) return false;
  if (ctx.isChatOpen) return false;
  if (ctx.isWaitingReply) return false;
  if (ctx.isApprovalActive) return false;
  if (ctx.isAgentBusy) return false;
  if (ctx.isContextMenuOpen) return false;
  if (ctx.isHiddenByBlacklist) return false;
  if (ctx.isSettingsOpen) return false;
  return true;
}

export const AMBIENT_POOLS = {
  catgirl: [
    { pose: 'loaf', text: '像小面包一样趴在边上陪你写代码喵~' },
    { pose: 'stretch', text: '伸——懒——腰——✦ 主人也动动肩膀呀' },
    { pose: 'drink', text: '吨吨吨炫半杯水，提醒主人别一直盯着屏幕~' },
    { pose: 'yawn', text: '哈啊…代码跑得挺稳嘛，我在旁边眯会儿眼睛喵' },
    { pose: 'happy', text: '四芒星发饰一闪一闪的，今天手感不错对吧✦' },
    { pose: 'thinking', text: '我在悄悄数主人一共敲了多少次回车键喵…' },
  ],
  roast_dev: [
    { pose: 'puffed', text: '这么久没动静，不会在憋一个惊天大重构吧？' },
    { pose: 'drink', text: '先喝口咖啡冷静下，等下 Bug 自己就跑出来了' },
    { pose: 'loaf', text: '趴着围观你写代码比看番下饭多了。' },
    { pose: 'stretch', text: '颈椎发出抗议警告啦，伸个懒腰再继续卷！' },
    { pose: 'thinking', text: '刚才那段逻辑我看挺顺眼的，可别手滑删掉了啊~' },
    { pose: 'proud', text: '今日报错计数还算可控，继续保持零红字！' },
  ],
  gentle_senpai: [
    { pose: 'drink', text: '稍微抿一口温水歇十秒吧，节奏慢一点也没关系~' },
    { pose: 'loaf', text: '我就安静趴在一旁守着，遇到难题随时点我说话哦' },
    { pose: 'stretch', text: '久坐容易肩酸呢，一起抬手伸个懒腰吧✦' },
    { pose: 'happy', text: '一点点推进就已经很棒啦，不用急着一口吃成胖子~' },
    { pose: 'yawn', text: '眼睛觉得干的话，记得望两眼窗外放松一下' },
  ],
  tsundere: [
    { pose: 'puffed', text: '哼，我才不是一直在等你开口呢，只是顺便路过！' },
    { pose: 'loaf', text: '桌面上这块地方刚好被我征用晒太阳了喵~' },
    { pose: 'drink', text: '喂、喂，再不喝水待会头晕我可不管你哦…💧' },
    { pose: 'coaxed', text: '其实…你专心写代码的时候还挺靠谱的嘛。' },
    { pose: 'stretch', text: '才不是无聊呢，猫猫做个拉伸很正常吧！' },
  ],
  genki: [
    { pose: 'happy', text: '耶！能量条满格待命中，随时准备陪主人冲刺✦' },
    { pose: 'stretch', text: '一二三伸懒腰！状态超绝好喵~' },
    { pose: 'drink', text: '干杯时间！炫完这口水继续刷绿所有测试！' },
    { pose: 'proud', text: '今天也是效率拉满的一天，棒棒哒✦' },
    { pose: 'loaf', text: '临时充电趴三十秒，下一轮立刻满血复活~' },
  ],
  concise: [
    { pose: 'drink', text: '补水提醒：喝口水。' },
    { pose: 'stretch', text: '久坐提示：活动一下肩颈。' },
    { pose: 'loaf', text: '待命中，有需要随时点击对话。' },
    { pose: 'happy', text: '当前状态正常，继续保持节奏✦' },
    { pose: 'idle', text: '雷达待命，随时响应指令。' },
  ],
};

export function pickAmbientLineAndPose(pool, lastState = {}, rng = Math.random) {
  const list = Array.isArray(pool) && pool.length ? pool : AMBIENT_POOLS.catgirl;
  const lastLine = lastState?.lastLine || '';
  const lastPose = lastState?.lastPose || '';

  let candidates = list.filter((it) => it.text !== lastLine && it.pose !== lastPose);
  if (!candidates.length) {
    candidates = list.filter((it) => it.text !== lastLine);
  }
  if (!candidates.length) {
    candidates = list.filter((it) => it.pose !== lastPose);
  }
  if (!candidates.length) {
    candidates = list;
  }

  const r = Math.max(0, Math.min(0.999999, Number(rng())));
  const picked = candidates[Math.floor(r * candidates.length)];
  return {
    text: picked.text,
    pose: picked.pose,
  };
}
