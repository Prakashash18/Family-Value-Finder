export type ActionPathway = "Stop" | "Think" | "Check" | "Talk";

export interface AnswerChoice {
  id: string;
  text: string;
  textZh: string;
  pathway: ActionPathway;
  statPct: number;
}

export interface Scenario {
  id: string;
  title: string;
  titleZh: string;
  setup: string;
  setupZh: string;
  imagePlaceholder: string;
  question: string;
  questionZh: string;
  choices: [AnswerChoice, AnswerChoice, AnswerChoice, AnswerChoice];
}

export const CUSTOM_SCENARIO_ID = "custom";

// Generic choices used when the user pastes their own scenario.
// These four options cover all four IMDA pathways and apply to any suspicious message.
export const genericChoices: [AnswerChoice, AnswerChoice, AnswerChoice, AnswerChoice] = [
  {
    id: "g-c1",
    text: "Don't tap, click, or respond — stop all interaction immediately.",
    textZh: "不要点击或回复——立即停止所有互动。",
    pathway: "Stop",
    statPct: 40,
  },
  {
    id: "g-c2",
    text: "Look closely at the details — check for spelling mistakes, mismatched names, or odd links.",
    textZh: "仔细检查细节——注意拼写错误、名称不匹配或奇怪的链接。",
    pathway: "Think",
    statPct: 28,
  },
  {
    id: "g-c3",
    text: "Search online to see if anyone else has reported this message or link as a scam.",
    textZh: "上网搜索，看看是否有其他人将此消息或链接举报为诈骗。",
    pathway: "Check",
    statPct: 18,
  },
  {
    id: "g-c4",
    text: "Show it to a trusted adult before doing anything else.",
    textZh: "在采取任何行动之前，先把它给可信任的大人看。",
    pathway: "Talk",
    statPct: 14,
  },
];

export const scenarios: Scenario[] = [
  // ─── Flagship / week-1 scenario ───────────────────────────────────────────
  {
    id: "scenario-1",
    title: "The Group Chat",
    titleZh: "群聊事件",
    setup:
      `You're added to a class group chat. Within minutes, students are piling on one classmate — sharing an embarrassing photo, mocking their appearance, and tagging others to join in. The person being targeted is in your class. They haven't said anything yet.`,
    setupZh:
      `你被加入了一个班级群聊。几分钟之内，同学们开始集体欺负一位同班同学——分享令人尴尬的照片、嘲笑他们的外貌，并@其他人加入。被针对的人和你在同一个班。他们目前还没有说什么。`,
    imagePlaceholder: "Group chat on a phone showing classmates piling on a peer",
    question: "You're in the chat. What do you do?",
    questionZh: "你在这个群里。你会怎么做？",
    choices: [
      {
        id: "s1-c1",
        text: "Leave the group and don't react to any of the posts — you don't want to be part of it or accidentally make things worse.",
        textZh: "退出群聊，不对任何帖子作出反应——你不想成为其中一部分，也不想无意间让情况更糟。",
        pathway: "Stop",
        statPct: 34,
      },
      {
        id: "s1-c2",
        text: "Stay but don't react yet — think about whether staying silent or hitting a laughing emoji actually makes you part of the problem.",
        textZh: "留在群里但暂时不作出反应——思考一下，保持沉默或点「哈哈」，是否也意味着你在默许这一切。",
        pathway: "Think",
        statPct: 22,
      },
      {
        id: "s1-c3",
        text: "Screenshot the messages quietly, then look up whether your school has an anti-bullying reporting process.",
        textZh: "悄悄截图，然后查看学校是否有反欺凌举报流程。",
        pathway: "Check",
        statPct: 18,
      },
      {
        id: "s1-c4",
        text: "Message the classmate being targeted privately to let them know you're not okay with it, or tell a teacher you trust.",
        textZh: "私下给被针对的同学发消息，让他们知道你不认同这种行为，或告诉你信任的老师。",
        pathway: "Talk",
        statPct: 26,
      },
    ],
  },

  // ─── Scam / phishing ──────────────────────────────────────────────────────
  {
    id: "scenario-2",
    title: "The $500 Prize",
    titleZh: "五百元大奖",
    setup:
      `An SMS arrives from an unknown number: "Congrats! You have won $500 in the SG100 Lucky Draw. Tap here to claim your reward before it expires at midnight: go.sg-lucky100.com/claim." You don't remember entering any lucky draw, but $500 is a lot of money and the link looks official.`,
    setupZh:
      `一条来自陌生号码的短信写道："恭喜！您已赢得SG100幸运抽奖五百新元奖金。请在今晚午夜前点击此链接领取奖励：go.sg-lucky100.com/claim。"您不记得参加过任何抽奖，但五百元是一笔不小的数目，而且链接看起来很正规。`,
    imagePlaceholder: "SMS message screenshot with prize notification",
    question: "What would you do?",
    questionZh: "您会怎么做？",
    choices: [
      {
        id: "s2-c1",
        text: "Don't tap anything yet — something feels off about a prize you never entered for.",
        textZh: "先别点击——对于一个从未参加过的抽奖，感觉有些不对劲。",
        pathway: "Stop",
        statPct: 32,
      },
      {
        id: "s2-c2",
        text: `Search online for "SG100 Lucky Draw" to see if it's a real promotion before doing anything.`,
        textZh: `上网搜索"SG100幸运抽奖"，确认这是否是真实的活动，再决定下一步。`,
        pathway: "Check",
        statPct: 28,
      },
      {
        id: "s2-c3",
        text: "Forward the SMS to a family member and ask if they've heard of this draw.",
        textZh: "把短信转发给家人，问问他们是否听说过这个抽奖活动。",
        pathway: "Talk",
        statPct: 22,
      },
      {
        id: "s2-c4",
        text: "Read the message again carefully — the link domain doesn't match any official .gov.sg site.",
        textZh: "仔细再读一遍短信——链接的域名与任何.gov.sg官方网站都不匹配。",
        pathway: "Think",
        statPct: 18,
      },
    ],
  },

  // ─── Stranger danger / gaming ─────────────────────────────────────────────
  {
    id: "scenario-3",
    title: "The Friendly Stranger",
    titleZh: "友善的陌生人",
    setup:
      `You're playing Mobile Legends when a player with a high-rank badge messages you: "You're so good! I have rare skins to trade — way better than the shop. Add me on Telegram and I'll send you the details." They seem genuinely friendly and the offer sounds exciting.`,
    setupZh:
      `您正在玩《Mobile Legends》，一名拥有高段位徽章的玩家向您发消息："你技术太棒了！我有稀有皮肤可以交换——比商店里的好多了。加我Telegram，我把详情发给你。"对方看起来非常友善，这个提议也很吸引人。`,
    imagePlaceholder: "In-game chat showing a friendly message from a stranger",
    question: "What would you do?",
    questionZh: "您会怎么做？",
    choices: [
      {
        id: "s3-c1",
        text: "Pause before moving to Telegram — trades outside the official game are not protected if something goes wrong.",
        textZh: "在转到Telegram之前先停下来想清楚——官方游戏外的交易，出问题后无法获得任何保障。",
        pathway: "Think",
        statPct: 21,
      },
      {
        id: "s3-c2",
        text: "Don't respond or move to another app — legitimate trades happen inside the game, not on private chats.",
        textZh: "不回复，也不跳到其他应用——正规的交易都在游戏内进行，不会转到私聊。",
        pathway: "Stop",
        statPct: 38,
      },
      {
        id: "s3-c3",
        text: "Look up their username and profile to see if other players have reported them.",
        textZh: "查找对方的用户名和资料，看看是否有其他玩家举报过他们。",
        pathway: "Check",
        statPct: 22,
      },
      {
        id: "s3-c4",
        text: "Tell a parent or older sibling about the offer and ask what they think before you do anything.",
        textZh: "在采取任何行动之前，把这个提议告诉家长或年长的兄姐，听听他们的看法。",
        pathway: "Talk",
        statPct: 19,
      },
    ],
  },

  // ─── Accidental tap / identity phishing ───────────────────────────────────
  {
    id: "scenario-4",
    title: "It Already Happened",
    titleZh: "已经发生了",
    setup:
      `You were scrolling a news article when a pop-up flashed and your finger slipped — you tapped it. Now you're on a page you don't recognise that says "Your account has been flagged. Verify your identity to avoid suspension" and is asking for your IC number. Your heart is pounding.`,
    setupZh:
      `您在浏览一篇新闻时，一个弹窗突然出现，手指不小心点了上去。现在，您进入了一个陌生的页面，上面写着"您的账户已被标记，请验证身份以避免停用"，并要求填写身份证号码。您的心跳加速。`,
    imagePlaceholder: "Suspicious webpage asking for IC number after accidental tap",
    question: "What would you do?",
    questionZh: "您会怎么做？",
    choices: [
      {
        id: "s4-c1",
        text: "Close the tab immediately and don't enter anything — you haven't given them any information yet.",
        textZh: "立即关闭页面，不输入任何信息——您还没有泄露任何资料。",
        pathway: "Stop",
        statPct: 42,
      },
      {
        id: "s4-c2",
        text: "Look at the URL bar: the address is a random string of letters, not a government or bank site.",
        textZh: "查看地址栏：这是一串随机字符，不是任何政府或银行网站的地址。",
        pathway: "Think",
        statPct: 23,
      },
      {
        id: "s4-c3",
        text: "Run a quick search on the page's web address to find out if others have flagged it as a scam.",
        textZh: "快速搜索该网页地址，看看其他人是否已将其举报为诈骗网站。",
        pathway: "Check",
        statPct: 12,
      },
      {
        id: "s4-c4",
        text: "Tell a parent or trusted adult straight away — even if you feel embarrassed about tapping the link.",
        textZh: "立刻告诉家长或可信任的大人——即使您对不小心点击链接感到难为情。",
        pathway: "Talk",
        statPct: 23,
      },
    ],
  },
];
