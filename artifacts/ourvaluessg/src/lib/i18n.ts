import type { Lang } from "../types";

interface Translations {
  nav: { back: string; previous: string };
  home: {
    tagline: string;
    startFamily: string;
    trySolo: string;
    runWorkshop: string;
    familyRules: string;
    ourFamilyWill: string;
  };
  workshop: {
    label: string;
    safetyPause: string;
    resumeSession: string;
    endWorkshop: string;
    stage: (n: number, total: number) => string;
  };
  scenario: {
    label: string;
    scenarioN: (n: number) => string;
    engineLabel: string;
    refreshedLabel: string;
    engineSub: string;
    engineCta: string;
    otherHeading: string;
    addOwn: string;
    addOwnCta: string;
  };
  parent: { chip: string; yourTurn: string; privacy: string; lockIn: string };
  solo: { chip: string; yourTurn: string; privacy: string; lockIn: string };
  pass: { heading: string; subtext: string; cta: string };
  child: { chip: string; yourTurn: string; privacy: string; lockIn: string };
  reveal: {
    alignedLabel: string; alignedHeading: string; alignedBoth: string; alignedNext: string;
    diffLabel: string; diffHeading: string; diffParent: string; diffChild: string; diffNext: string;
    cta: string; noData: string; startOver: string;
  };
  soloReveal: {
    label: string; heading: string; yourAnswer: string; cta: string; families: string;
  };
  talk: {
    label: string;
    next: string;
    agree: string;
    cardForParent: string;
    cardForChild: string;
    cardNeutral: string;
    audienceParent: string;
    audienceChild: string;
    audienceBoth: string;
    grownUpNote: string;
    grownUpBody: string;
  };
  rule: {
    label: string; heading: string; prompt: string;
    inputLabel: string; placeholder: string; hint: string; cta: string;
  };
  done: {
    label: string; heading: string; scenarioLabel: string; ruleLabel: string;
    rulePrefix: string; signed: string; save: string; saved: string;
    tryAnother: string; savedMsg: string;
  };
  customInput: {
    divider: string;
    pasteLabel: string;
    pastePrompt: string;
    uploadLabel: string;
    uploadHint: string;
    chooseFile: string;
    noFileChosen: string;
    submit: string;
    checking: string;
    checkingSub: string;
    safeHeading: string;
    safeSub: string;
    unsafeHeading: string;
    unsafeMessage: string;
    continue: string;
    yourSituation: string;
    genericQuestion: string;
  };
}

const en: Translations = {
  nav: { back: "← Back", previous: "← Previous" },
  home: {
    tagline: '"See where your family would actually disagree — before it counts."',
    startFamily: "Start as a family",
    trySolo: "Try it solo",
    runWorkshop: "Run a workshop",
    familyRules: "Our family rules",
    ourFamilyWill: "Our family will",
  },
  workshop: {
    label: "Workshop",
    safetyPause: "Safety pause",
    resumeSession: "Resume session",
    endWorkshop: "End workshop",
    stage: (n, total) => `Stage ${n} of ${total}`,
  },
  scenario: {
    label: "Scenario",
    scenarioN: (n) => `Scenario ${n}`,
    engineLabel: "This week's scenario",
    refreshedLabel: "Refreshed weekly",
    engineSub: "Picked from situations Singapore families actually face.",
    engineCta: "Start this scenario",
    otherHeading: "Or try a different one",
    addOwn: "Have a real situation to discuss?",
    addOwnCta: "Add it",
  },
  parent: {
    chip: "Parent",
    yourTurn: "Your turn",
    privacy: "Your answer stays hidden until you both finish.",
    lockIn: "Lock in my answer",
  },
  solo: {
    chip: "You",
    yourTurn: "Your turn",
    privacy: "Answer honestly. No one is watching.",
    lockIn: "See how others react",
  },
  pass: {
    heading: "Now hand the phone to your child.",
    subtext: "Don't show your answer. They'll face the same situation fresh — that's the whole point.",
    cta: "Ready — child has the phone",
  },
  child: {
    chip: "Child",
    yourTurn: "Your turn",
    privacy: "Your answer stays hidden until you both finish.",
    lockIn: "Lock in my answer",
  },
  reveal: {
    alignedLabel: "Aligned",
    alignedHeading: "You're aligned here.",
    alignedBoth: "You both said",
    alignedNext: "Now make it official as a family rule.",
    diffLabel: "Different reactions",
    diffHeading: "You'd react differently.",
    diffParent: "Parent would…",
    diffChild: "Child would…",
    diffNext: "That's not a problem — it's the conversation you've never had.",
    cta: "Talk it through",
    noData: "No answers recorded yet.",
    startOver: "Start over",
  },
  soloReveal: {
    label: "How families usually react",
    heading: "Here's how families usually split on this.",
    yourAnswer: "Your answer",
    cta: "Talk it through",
    families: "of families",
  },
  talk: {
    label: "Neutral translator",
    next: "Next",
    agree: "Agree our rule",
    cardForParent: "What your child might be feeling",
    cardForChild: "What your parent is worried about",
    cardNeutral: "A fair way to see both",
    audienceParent: "For the parent",
    audienceChild: "For the child",
    audienceBoth: "For both of you",
    grownUpNote: "This part is for the grown-up",
    grownUpBody: "Your child's instinct showed more openness than avoidance. Before making a rule that teaches only caution, consider how to honour that impulse — and keep it safe.",
  },
  rule: {
    label: "Your family rule",
    heading: "Put it into words.",
    prompt: "If this happens again, our family will…",
    inputLabel: "Child types this part",
    placeholder: "…talk to a parent before tapping anything.",
    hint: "Keep it simple. One sentence. Something you'll both actually remember.",
    cta: "Sign it",
  },
  done: {
    label: "Done",
    heading: "Your shared rule.",
    scenarioLabel: "Scenario",
    ruleLabel: "Our rule",
    rulePrefix: "If this happens again, our family will",
    signed: "Signed by our family",
    save: "Save rule",
    saved: "Saved",
    tryAnother: "Try another scenario",
    savedMsg: "Saved to your family rules.",
  },
  customInput: {
    divider: "Or bring your own",
    pasteLabel: "Paste a suspicious message or link",
    pastePrompt: "Paste the message or link here…",
    uploadLabel: "Upload a screenshot",
    uploadHint: "We'll extract the situation from the image.",
    chooseFile: "Choose image",
    noFileChosen: "No file chosen",
    submit: "Check it",
    checking: "Checking this is safe to discuss…",
    checkingSub: "This only takes a moment.",
    safeHeading: "Ready to discuss.",
    safeSub: "The situation looks safe to use.",
    unsafeHeading: "Let's approach this safely.",
    unsafeMessage: "Let's not open this directly — here's a safe version to talk about instead.",
    continue: "Continue",
    yourSituation: "Your situation",
    genericQuestion: "What would you do?",
  },
};

const zh: Translations = {
  nav: { back: "← 返回", previous: "← 上一步" },
  home: {
    tagline: "「在现实发生之前，先了解家人在网络风险中的真实反应。」",
    startFamily: "以家庭方式开始",
    trySolo: "单独体验",
    runWorkshop: "开展工作坊",
    familyRules: "我们的家规",
    ourFamilyWill: "我们家会",
  },
  workshop: {
    label: "工作坊",
    safetyPause: "安全暂停",
    resumeSession: "继续活动",
    endWorkshop: "结束工作坊",
    stage: (n, total) => `第 ${n} 阶段 / 共 ${total} 阶段`,
  },
  scenario: {
    label: "情景",
    scenarioN: (n) => `情景 ${n}`,
    engineLabel: "本周情景",
    refreshedLabel: "每周更新",
    engineSub: "来自新加坡家庭真实面临的情况。",
    engineCta: "开始这个情景",
    otherHeading: "或选择其他情景",
    addOwn: "有自己想讨论的情况？",
    addOwnCta: "添加",
  },
  parent: {
    chip: "家长",
    yourTurn: "轮到您了",
    privacy: "您的答案将在双方完成后才会揭晓。",
    lockIn: "确认我的答案",
  },
  solo: {
    chip: "您",
    yourTurn: "轮到您了",
    privacy: "请诚实回答。没有对错之分。",
    lockIn: "查看其他家庭的反应",
  },
  pass: {
    heading: "现在把手机交给孩子。",
    subtext: "不要让孩子看到您的答案。他们需要独立面对同样的情景——这正是关键所在。",
    cta: "孩子已接过手机",
  },
  child: {
    chip: "孩子",
    yourTurn: "轮到你了",
    privacy: "你的答案将在双方完成后才会揭晓。",
    lockIn: "确认我的答案",
  },
  reveal: {
    alignedLabel: "一致",
    alignedHeading: "你们的想法一致。",
    alignedBoth: "你们都选择了",
    alignedNext: "现在把它定为家规吧。",
    diffLabel: "反应不同",
    diffHeading: "你们的反应不同。",
    diffParent: "家长会……",
    diffChild: "孩子会……",
    diffNext: "这不是问题——这正是你们从未有过的对话。",
    cta: "一起讨论",
    noData: "尚未记录任何答案。",
    startOver: "重新开始",
  },
  soloReveal: {
    label: "其他家庭的反应",
    heading: "其他家庭通常是这样反应的。",
    yourAnswer: "您的选择",
    cta: "一起讨论",
    families: "的家庭",
  },
  talk: {
    label: "中立翻译",
    next: "下一步",
    agree: "确定家规",
    cardForParent: "孩子可能的感受",
    cardForChild: "家长担心的是什么",
    cardNeutral: "兼顾双方的视角",
    audienceParent: "给家长看",
    audienceChild: "给孩子看",
    audienceBoth: "给双方看",
    grownUpNote: "这部分是给大人看的",
    grownUpBody: "孩子的本能表现出了更多的开放性，而不只是回避。在制定一条只教导谨慎的家规之前，请考虑如何认可这种本能——同时保持安全。",
  },
  rule: {
    label: "我们的家规",
    heading: "用自己的话写下来。",
    prompt: "如果这种情况再次发生，我们家会……",
    inputLabel: "由孩子输入这部分",
    placeholder: "……在点击任何东西之前先告诉家长。",
    hint: "保持简洁。一句话。双方都能记住的话。",
    cta: "签署",
  },
  done: {
    label: "完成",
    heading: "你们的共同家规。",
    scenarioLabel: "情景",
    ruleLabel: "我们的家规",
    rulePrefix: "如果这种情况再次发生，我们家会",
    signed: "由我们家庭共同签署",
    save: "保存家规",
    saved: "已保存",
    tryAnother: "尝试另一个情景",
    savedMsg: "已保存至您的家规。",
  },
  customInput: {
    divider: "或带入你自己的情景",
    pasteLabel: "粘贴可疑消息或链接",
    pastePrompt: "在此处粘贴消息或链接……",
    uploadLabel: "上传截图",
    uploadHint: "我们将从图片中提取情景内容。",
    chooseFile: "选择图片",
    noFileChosen: "未选择文件",
    submit: "安全检查",
    checking: "正在检查是否适合讨论……",
    checkingSub: "只需片刻。",
    safeHeading: "可以开始讨论了。",
    safeSub: "该情景可以安全使用。",
    unsafeHeading: "让我们安全地谈论这个话题。",
    unsafeMessage: "我们不直接处理这个内容——以下是一个可以安全讨论的版本。",
    continue: "继续",
    yourSituation: "您的情景",
    genericQuestion: "您会怎么做？",
  },
};

export const translations: Record<Lang, Translations> = { en, zh };
