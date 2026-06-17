// Workshop mode content — facilitator run-sheet, icebreaker, exchange prompts.
// Written for a 30-min facilitated session with several families in the room.

export interface ScriptLine {
  en: string;
  zh: string;
}

export interface WorkshopStageData {
  label: ScriptLine;
  title: ScriptLine;
  sub: ScriptLine;
  script: ScriptLine[];
}

// ── Stage 0: Break the ice ────────────────────────────────────────────────

export const ICEBREAKER = {
  question: {
    en: "Who would spot an online scam first — parents or kids?",
    zh: "谁会最先发现网络诈骗——家长还是孩子？",
  },
  instruction: {
    en: "Ask the room to vote by show of hands. Count roughly.",
    zh: "请在场的人举手投票，大致数一下。",
  },
  optionA: {
    en: "Parents — we know the tricks",
    zh: "家长——我们了解这些把戏",
  },
  optionB: {
    en: "Kids — we're savvier online",
    zh: "孩子——我们更懂网络",
  },
  revealCta: {
    en: "Show the answer",
    zh: "揭晓答案",
  },
  reveal: {
    en: "Research shows adults are more likely to lose money to scammers — but kids are more likely to click phishing links. You each have different blind spots. That's exactly why this conversation matters.",
    zh: "研究显示，成年人更容易在诈骗中损失金钱——但孩子更容易点击钓鱼链接。你们各有不同的盲点。这正是这场对话如此重要的原因。",
  },
  note: {
    en: "Let the laughter settle, then ask: 'What would happen in YOUR family?' That's the question we're about to find out.",
    zh: "等笑声平静后，问道：「在你们家会怎样？」这正是我们接下来要探索的问题。",
  },
};

// ── Stage 1: Family breakout ──────────────────────────────────────────────

export const BREAKOUT_SCRIPT: ScriptLine[] = [
  {
    en: "Each family picks up one device. One person opens the app and taps 'Start as a family.'",
    zh: "每个家庭拿一台设备。一个人打开应用，点击「以家庭方式开始」。",
  },
  {
    en: "Parent goes first — reads the scenario and locks in an answer privately, without showing the child.",
    zh: "家长先来——阅读情景，私下确认答案，不要让孩子看到。",
  },
  {
    en: "Then pass the phone to the child. Their answer stays hidden until both have finished.",
    zh: "然后将手机传给孩子。双方都完成之前，答案保持隐藏。",
  },
  {
    en: "Look at the reveal together. Remind them: different reactions are completely normal — that's the whole point.",
    zh: "一起查看揭示结果。提醒他们：不同的反应是完全正常的——这正是重点所在。",
  },
  {
    en: "Work through the three translator cards. Encourage them to take turns reading each one aloud.",
    zh: "浏览三张翻译卡片。鼓励他们轮流大声朗读每一张。",
  },
  {
    en: "Child types the family rule. One sentence — something they'll both actually remember.",
    zh: "由孩子输入家规。一句话——双方都能记住的话。",
  },
];

export const BREAKOUT_WATCHFOR: ScriptLine[] = [
  {
    en: "If a family seems stuck: 'There's no right answer — just pick what feels honest.'",
    zh: "如果某个家庭感到困惑：「没有正确答案——选一个感觉真实的就好。」",
  },
  {
    en: "If tension rises: use the Safety pause button below — it resets the room without singling anyone out.",
    zh: "如果气氛变得紧张：使用下方的「安全暂停」按钮——它能重置氛围，而不会针对任何人。",
  },
  {
    en: "Remind families: nothing shared here leaves this room.",
    zh: "提醒各家庭：在这里分享的内容不会带出这个房间。",
  },
];

// ── Stage 2: Cross-family exchange ────────────────────────────────────────

export const EXCHANGE_PROMPTS: ScriptLine[] = [
  {
    en: "Ask 2–3 families to read their family rule out loud.",
    zh: "邀请2至3个家庭大声朗读各自的家规。",
  },
  {
    en: "'Where did parents and kids see things most differently in your family?'",
    zh: "「在你们家，家长和孩子在哪些方面的看法差异最大？」",
  },
  {
    en: "'Did anyone's rule surprise you — and why?'",
    zh: "「有没有哪个家庭的家规让你感到意外？为什么？」",
  },
  {
    en: "'What's one thing you'd tell every family in this room to do online?'",
    zh: "「你会建议在场的每个家庭在网络上做的一件事是什么？」",
  },
  {
    en: "Close with: 'The fact that you had this conversation at all is the thing most families never do. That's worth something.'",
    zh: "以这句话结束：「你们能够进行这场对话，本身就是大多数家庭从未做到的事。这很有意义。」",
  },
];
