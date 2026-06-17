// Neutral Translator — given a scenario + both answers, returns three cards
// that help a parent and child actually hear each other.
//
// TODO: replace with SEA-LION / LLM call once API is available.
// The scripted templates below are the fallback / offline baseline.

import type { Scenario, AnswerChoice, ActionPathway } from "../data/scenarios";

export interface TranslationCard {
  body: string;
  bodyZh: string;
  audience: "parent" | "child" | "both";
  hasGrownUpNote?: boolean;
}

export interface TranslationResult {
  forParent: TranslationCard;
  forChild: TranslationCard;
  neutral: TranslationCard;
}

// ─── Per-scenario lookup tables ────────────────────────────────────────────

type PerPathway = Record<ActionPathway, { body: string; bodyZh: string }>;
type AlignVariant = { same: { body: string; bodyZh: string }; diff: { body: string; bodyZh: string } };

interface ScenarioScript {
  forParent: PerPathway;   // keyed by child's pathway — what is the child feeling?
  forChild: PerPathway;    // keyed by parent's pathway — what is the parent worried about?
  neutral: AlignVariant;
}

const scripts: Record<string, ScenarioScript> = {

  // ── Scenario 1: The Group Chat (cyberbullying) ──────────────────────────
  "scenario-1": {
    forParent: {
      Stop: {
        body: "Leaving the group is your child saying 'I don't want to be part of this' — even if it feels like walking away from the victim. They may feel powerless to stop what's happening and are protecting their own safety first. That instinct is real and valid, even when it's uncomfortable.",
        bodyZh: "退出群聊是孩子在说「我不想成为这一切的一部分」——即使感觉像是在抛下受害者。他们可能觉得自己没有能力阻止这一切，首先保护自己的安全。这种本能是真实而正当的，即使感觉不那么舒服。",
      },
      Think: {
        body: "Your child stayed in the chat — which means they're still watching, still processing. That tension between wanting to act and not knowing how is a sign of moral awareness, not indifference. They haven't given up; they just don't know what's safe yet.",
        bodyZh: "孩子留在了群里——这意味着他们仍在观察，仍在思考。想要行动却不知道该怎么做，这种内心矛盾是道德意识的体现，而不是冷漠。他们并没有放弃，只是还不知道什么是安全的做法。",
      },
      Check: {
        body: "Your child reached for structure — documenting what happened before acting. This takes calm under pressure and shows they understand that feelings alone don't change things. They want a path that will actually work, not just feel good in the moment.",
        bodyZh: "孩子选择了有条理的方式——先记录发生的事情，再采取行动。这需要在压力下保持冷静，也说明他们明白仅凭情绪并不能改变现实。他们想要一条真正有效的路，而不只是当下感觉良好。",
      },
      Talk: {
        body: "Your child chose the hardest path socially. Reaching out to the classmate or telling a teacher risks making themselves a target. The instinct to protect someone else, even at personal cost, is genuinely courageous. It deserves to be named — not just as the 'right answer' but as something you're proud of.",
        bodyZh: "孩子选择了社交上最难的那条路。主动联系被针对的同学或告诉老师，可能会让自己成为下一个目标。保护别人的本能，即使要付出个人代价，也是真正的勇气。值得认可——不仅因为这是「正确答案」，更因为这让你感到骄傲。",
      },
    },
    forChild: {
      Stop: {
        body: "Your parent's instinct was to get you out of the situation first — away from the content, away from the risk of being seen as part of it. That's not telling you not to care. It's saying: protect yourself first, so you have room to figure out what else you can do safely.",
        bodyZh: "家长的本能是先让你远离这种情况——远离那些内容，避免被认为是其中一员。这不是在说让你漠不关心。而是说：先保护好自己，才有空间安全地想清楚接下来该怎么做。",
      },
      Think: {
        body: "Your parent wanted you to sit with the discomfort before acting — to really feel the weight of what was happening. That's not asking you to do nothing. It's asking you to be a thoughtful witness, someone who acts with intention rather than impulse.",
        bodyZh: "家长希望你在行动前先承受一下那种不适感——真正感受到这件事的分量。这不是让你什么都不做。而是希望你成为一个有思考的见证者——有意图地行动，而不是冲动行事。",
      },
      Check: {
        body: "Your parent went for documentation because they know that feelings alone don't change school policy. They want the bullying dealt with properly, with evidence, not just patched over. That's a practical kind of care — making sure there's a record so adults can actually do something.",
        bodyZh: "家长选择记录，因为他们知道仅凭情绪无法改变学校政策。他们希望欺凌问题得到妥善处理，有据可查，而不只是草草了事。这是一种务实的关爱——确保有记录，让大人真正能采取行动。",
      },
      Talk: {
        body: "Your parent's first instinct was to make sure someone knew. They believe you're capable of being the person who speaks up — and they trust you to do it in a way that's safe. That's not pressure. That's confidence in you.",
        bodyZh: "家长的第一反应是确保有人知道这件事。他们相信你有能力成为那个发声的人——也相信你能以安全的方式做到。这不是压力，而是对你的信任。",
      },
    },
    neutral: {
      same: {
        body: "You both reached for the same instinct — that's a strong foundation. Now talk about the 'how': do you act alone or together? What if speaking up makes things worse before they get better?",
        bodyZh: "你们的本能反应相同——这是一个很好的基础。现在谈谈「怎么做」：是单独行动还是一起？如果发声让事情在好转之前变得更糟，怎么办？",
      },
      diff: {
        body: "You each reached for different tools — one more protective, one more active. Neither is wrong. A family rule that works might combine both: protect yourself first, then look for a safe way to act. You fill in the details together.",
        bodyZh: "你们各自选择了不同的方式——一个更注重保护，一个更倾向行动。都没有错。一条有效的家规或许可以结合两者：先保护自己，再寻找安全的行动方式。细节由你们一起决定。",
      },
    },
  },

  // ── Scenario 2: The $500 Prize (scam SMS) ──────────────────────────────
  "scenario-2": {
    forParent: {
      Stop: {
        body: "Not tapping felt like the safest move — and your child trusted that feeling even without being able to explain it. The discomfort itself was doing the right job. That kind of gut-level wariness is worth reinforcing, not just drilling rules into.",
        bodyZh: "不点击感觉是最安全的选择——孩子信任了这种感觉，即使无法说清楚原因。不适感本身就在发挥应有的作用。这种本能上的警觉值得鼓励，而不只是反复灌输规则。",
      },
      Check: {
        body: "Your child's instinct was to find out more before committing to anything. That's exactly the kind of deliberate thinking that protects against scams. They didn't just dismiss it as fake, and they didn't fall for the excitement — they looked for facts.",
        bodyZh: "孩子的本能是在做任何决定之前先了解更多情况。这正是防范诈骗所需要的那种审慎思考。他们既没有直接认定是假的，也没有被兴奋冲昏头脑——而是去寻找事实。",
      },
      Talk: {
        body: "Forwarding it to someone else shows your child knows they can't always judge these things alone — and that asking for help is a smart move, not a sign of naivety. They were protecting themselves by pulling in backup.",
        bodyZh: "把消息转发给其他人，说明孩子知道自己不是每次都能独自判断——寻求帮助是明智之举，而不是幼稚的表现。他们在用寻求支持的方式保护自己。",
      },
      Think: {
        body: "Your child slowed down and looked at the actual details. Reading carefully is exactly how adults spot the tells that scammers rely on people missing. They were already thinking critically — that's a real skill.",
        bodyZh: "孩子放慢了速度，仔细查看了实际细节。认真阅读正是大人识破骗局的方式——那些骗子就是指望人们忽视这些细节。孩子已经在进行批判性思考——这是一种真正的能力。",
      },
    },
    forChild: {
      Stop: {
        body: "Your parent didn't want you anywhere near a suspicious link. That's not them thinking you're naive — it's knowing that even experienced adults get caught out. The rule isn't about trusting you less; it's about the scam being that good.",
        bodyZh: "家长不希望你靠近任何可疑链接。这不是在说你不够聪明——而是因为即使是有经验的大人也会上当。这条规则不是不信任你，而是诈骗本身就是那么厉害。",
      },
      Check: {
        body: "Your parent wanted to verify before doing anything because once you've clicked a bad link, it's hard to undo. Checking first is how adults stay a step ahead — not by being suspicious of everything, but by slowing down for the things that matter.",
        bodyZh: "家长希望在行动前先核实，因为一旦点击了有害链接，就很难挽回。先核实是大人保持领先的方式——不是对一切都持怀疑态度，而是在重要事情上放慢脚步。",
      },
      Talk: {
        body: "Your parent wanted someone else involved because two pairs of eyes are better than one when something involves money or personal information. That's not them not trusting your judgement — it's them knowing that scammers specifically design things to trick even careful people.",
        bodyZh: "家长希望让其他人参与，因为涉及金钱或个人信息时，两双眼睛比一双强。这不是不相信你的判断力——而是他们知道骗子专门设计了那些能骗过谨慎之人的方案。",
      },
      Think: {
        body: "Your parent read the small print — the domain name, the urgency, the offer that's too good. That analytical lens is a skill you can learn too. Scams work because they're built to feel urgent and real; slowing down on the details is the antidote.",
        bodyZh: "家长仔细看了那些细节——域名、紧迫感、听起来太好的优惠。这种分析能力你也可以学会。诈骗之所以有效，是因为它们设计得紧迫而真实；关注细节、放慢脚步才是解药。",
      },
    },
    neutral: {
      same: {
        body: "You both spotted that something was off. That shared instinct is your family's first line of defence — trust it. The rule you make might be simple: when something feels off, you check with each other before doing anything.",
        bodyZh: "你们都察觉到了有些不对劲。这种共同的直觉是你们家庭的第一道防线——要信任它。你们制定的家规可以很简单：感觉不对劲时，在行动之前互相确认。",
      },
      diff: {
        body: "Between you, you covered more ground than either of you would alone — one wanted to stop, the other to check. The rule might be: slow down, and check with each other. Together you're harder to fool.",
        bodyZh: "你们两个加在一起，比任何一个人单独判断都更全面——一个想停下来，另一个想核查。家规或许可以是：放慢脚步，互相确认。在一起，你们更难被愚弄。",
      },
    },
  },

  // ── Scenario 3: The Friendly Stranger (gaming) ─────────────────────────
  "scenario-3": {
    forParent: {
      Think: {
        body: "Your child sensed something was off but didn't want to be rude or miss a genuine offer. That tension between friendliness and wariness is exactly the manipulation this kind of scam is built on. They were processing it in real time — which is harder than it sounds when you're excited.",
        bodyZh: "孩子察觉到了一些不对劲，但又不想显得无礼或错过真正的机会。这种在友善与警觉之间的矛盾，正是这类诈骗所利用的。他们在实时处理这种情况——当你感到兴奋时，这比听起来要难。",
      },
      Stop: {
        body: "Your child trusted their gut and didn't engage — which is genuinely hard in a game environment where ignoring someone can feel rude or antisocial. They chose safety over social comfort, and that takes more resolve than it looks like from the outside.",
        bodyZh: "孩子信任了自己的直觉，没有回应——在游戏环境中这其实很难，因为无视别人会感觉很失礼或不合群。他们选择了安全而不是社交上的舒适感，这需要比看起来更多的意志力。",
      },
      Check: {
        body: "Your child wanted proof before making a judgement. In a world where everyone claims to be legitimate, looking up someone's reputation first is a responsible instinct — especially when the stakes feel low but trust is actually involved.",
        bodyZh: "孩子在做判断之前想要证据。在一个人人都声称自己是正规的世界里，先查清楚对方的信誉是一种负责任的本能——尤其是在风险看似不大但实际上涉及信任的情况下。",
      },
      Talk: {
        body: "Your child resisted the excitement long enough to pause and bring a parent in. That's not a failure of independence — it's knowing when a second opinion matters. They were protecting themselves by not deciding alone.",
        bodyZh: "孩子克制住了兴奋，停下来并让家长参与进来。这不是缺乏独立性——而是知道什么时候需要第二意见。他们通过不独自决定来保护自己。",
      },
    },
    forChild: {
      Think: {
        body: "Your parent didn't say no outright — they said slow down. Because the warning signs in this kind of offer are subtle, and recognising them in the moment is hard. They want you to be able to spot them yourself next time, not just follow a rule blindly.",
        bodyZh: "家长没有直接说不——而是说放慢脚步。因为这类提议中的警告信号很微妙，当下识别它们并不容易。他们希望你下次能自己发现这些信号，而不只是盲目地遵守规则。",
      },
      Stop: {
        body: "Your parent's gut was: don't go to another app. That's not distrust of you — it's knowledge of how these schemes work. Legitimate trades in games happen inside the game, and anyone pulling you out of that safety net is worth being suspicious of.",
        bodyZh: "家长的直觉是：不要跳到其他应用。这不是不信任你——而是了解这类骗局的运作方式。游戏内的正规交易都在游戏内进行，任何把你带离这个安全环境的人都值得怀疑。",
      },
      Check: {
        body: "Your parent wanted to look up the person's reputation first — because strangers with exciting offers are only trustworthy if others have verified them. That's not cynicism; it's how you protect yourself from people who rely on you not checking.",
        bodyZh: "家长想先查清楚对方的信誉——因为带着诱人提议的陌生人，只有在他人验证过之后才值得信任。这不是愤世嫉俗；而是保护自己不被那些依靠你不去核查而行骗的人所害。",
      },
      Talk: {
        body: "Your parent wanted to be part of the decision — not to take over, but because this is exactly the kind of situation where a second opinion protects you from a mistake you can't easily undo. They wanted to help, not control.",
        bodyZh: "家长想参与这个决定——不是要接管，而是因为这正是需要第二意见的情况，可以保护你不犯难以挽回的错误。他们是想帮助你，而不是控制你。",
      },
    },
    neutral: {
      same: {
        body: "You were both cautious in the same way. Use that shared wariness to talk about where the line is — when is a gaming stranger genuinely friendly, and when does an offer stop being exciting and start being suspicious?",
        bodyZh: "你们都以同样的方式保持了谨慎。借此机会谈谈边界在哪里——什么时候游戏中的陌生人是真正友好的，什么时候一个提议从令人兴奋变成令人怀疑？",
      },
      diff: {
        body: "One of you was ready to pause, the other to act. A shared rule that works might be: never move a trade off the official platform without checking with each other first. You fill in the rest.",
        bodyZh: "你们一个准备先停下来，另一个准备行动。一条有效的共同规则可以是：在没有先互相确认的情况下，绝不把交易转移到官方平台之外。其余细节由你们自己填写。",
      },
    },
  },

  // ── Scenario 4: It Already Happened (accidental tap) ───────────────────
  "scenario-4": {
    forParent: {
      Stop: {
        body: "Closing the page immediately was exactly the right call — and your child did it without panicking or entering anything. That's composure under pressure. It's worth saying out loud: they handled it well, even in a scary moment.",
        bodyZh: "立即关闭页面正是正确的做法——而且孩子做到了，没有慌乱，没有输入任何信息。这是在压力下保持冷静的表现。值得大声说出来：即使在那么紧张的时刻，他们处理得很好。",
      },
      Think: {
        body: "Your child took a breath and looked at the page critically before doing anything else. Reading the URL before acting shows they're already thinking like someone who's been warned about these tricks — and who takes that warning seriously.",
        bodyZh: "孩子深呼一口气，在做任何事情之前批判性地审视了这个页面。在行动前查看网址，说明他们已经在像一个了解这些把戏的人那样思考——并且认真对待这些警告。",
      },
      Check: {
        body: "Your child wanted to know if others had been caught by this before acting either way. That's careful thinking — gathering information before assuming, rather than reacting from panic. They were trying to understand what was actually happening.",
        bodyZh: "孩子想先了解是否有其他人遇到过这种情况，再决定怎么做。这是审慎的思考——在行动之前收集信息，而不是因为恐慌而仓促反应。他们在努力理解究竟发生了什么。",
      },
      Talk: {
        body: "Your child's first instinct was to tell someone — even knowing they might feel embarrassed about the accidental tap. That honesty, in a moment of panic, is exactly the habit that keeps small mistakes from becoming bigger ones.",
        bodyZh: "孩子的第一反应是告诉别人——即使知道自己可能因为不小心点击而感到尴尬。在慌乱时刻的这种坦诚，正是防止小错误演变成大问题的关键习惯。",
      },
    },
    forChild: {
      Stop: {
        body: "Your parent's instinct — close it, don't touch it — protects you before anything else can go wrong. Not because they think you did something bad. Because the faster you disengage from a phishing page, the less it can do.",
        bodyZh: "家长的本能——关掉它，不要碰——是在任何事情变得更糟之前保护你。不是因为他们认为你做错了什么。而是因为你越快脱离钓鱼页面，它能造成的危害就越小。",
      },
      Think: {
        body: "Your parent looked at the details — the URL, the language, the pressure tactics. That analytical lens is a learnable skill, and they want you to have it too. Scams are designed to create panic; slowing down to read is how you push back.",
        bodyZh: "家长审视了那些细节——网址、措辞、制造压力的手法。这种分析思维是可以学习的技能，他们希望你也能掌握。诈骗是为了制造恐慌而设计的；放慢脚步、仔细阅读才是反制的方法。",
      },
      Check: {
        body: "Your parent would search the web address — because if it's a known scam, there's usually official guidance on next steps, and you might not be the only one being targeted. Knowledge of the situation helps you respond, not just react.",
        bodyZh: "家长会搜索那个网址——因为如果这是已知的诈骗，通常会有官方的应对指引，而且你可能不是唯一的目标。了解情况能帮助你做出回应，而不只是反应。",
      },
      Talk: {
        body: "Your parent would tell someone immediately — not to get in trouble, but because adults have access to resources you might not know about, like ScamShield or the police hotline. Speed matters in these situations; telling someone fast limits the damage.",
        bodyZh: "家长会立刻告诉别人——不是为了惹麻烦，而是因为大人能获取你可能不知道的资源，比如ScamShield或警察热线。在这种情况下，速度很重要；尽快告诉别人可以减少损失。",
      },
    },
    neutral: {
      same: {
        body: "You both moved quickly in the same direction. A family that can do that handles real crises well. The rule to make now is about what comes next — who do you call, and how quickly?",
        bodyZh: "你们都迅速地朝同一个方向行动。能做到这一点的家庭，在真正的危机中应对得很好。现在要制定的家规是关于接下来的步骤——你们打给谁，多快？",
      },
      diff: {
        body: "One of you prioritised stopping, the other knowing. Both matter — and they're not in conflict. Your rule might cover both steps in order: close it first, then figure out together what happened and what to do next.",
        bodyZh: "你们一个优先考虑停止，另一个优先考虑了解情况。两者都重要——而且并不矛盾。你们的家规可以按顺序包含两个步骤：先关掉，然后一起弄清楚发生了什么，以及下一步该怎么做。",
      },
    },
  },
};

// ── Fallback for custom / unknown scenarios ─────────────────────────────

const fallback: ScenarioScript = {
  forParent: {
    Stop: {
      body: "Your child's instinct was to disengage — to remove themselves from the situation before it could escalate. That protective instinct is real, even when the right next step isn't obvious yet.",
      bodyZh: "孩子的本能是脱离——在情况升级之前让自己远离。这种保护性的本能是真实的，即使下一步该怎么做还不明朗。",
    },
    Think: {
      body: "Your child paused to process before acting. That's harder than it sounds in a moment of excitement or pressure. They were trying to be deliberate, not impulsive — and that's worth noticing.",
      bodyZh: "孩子在行动前停下来思考。在兴奋或压力的时刻，这比听起来要难。他们在努力深思熟虑，而不是冲动行事——这值得关注。",
    },
    Check: {
      body: "Your child went looking for more information before deciding. That instinct — to understand a situation before committing — is a form of self-protection that's easy to overlook when it looks like hesitation.",
      bodyZh: "孩子在做决定之前去寻找更多信息。这种本能——在承诺之前先了解情况——是一种容易被误认为犹豫不决的自我保护方式。",
    },
    Talk: {
      body: "Your child wanted to involve someone else — which means they knew the situation was bigger than what they could navigate alone. That self-awareness takes trust, and trust takes time. It's worth acknowledging.",
      bodyZh: "孩子想让别人参与进来——这意味着他们知道这种情况超出了自己独自应对的能力。这种自我认知需要信任，而信任需要时间积累。值得认可。",
    },
  },
  forChild: {
    Stop: {
      body: "Your parent's instinct was to disengage first and ask questions later. That's not them overreacting — it's knowing that once you're in some situations, the options narrow quickly. Getting out first keeps more doors open.",
      bodyZh: "家长的本能是先脱离，之后再问问题。这不是反应过度——而是知道一旦陷入某些情况，选择余地会迅速缩小。先离开能保留更多选择。",
    },
    Think: {
      body: "Your parent wanted you to slow down and think critically. Not because they doubt you, but because pressure and excitement are the exact conditions scammers and manipulators count on. Thinking first is a skill, not a delay.",
      bodyZh: "家长希望你放慢脚步，进行批判性思考。不是因为不信任你，而是因为压力和兴奋正是骗子和操纵者所依赖的条件。先思考是一种技能，不是拖延。",
    },
    Check: {
      body: "Your parent went to verify — because claiming to be legitimate is easy, and proof is what separates trustworthy from convincing. Checking isn't the same as being suspicious of everyone; it's being fair to yourself.",
      bodyZh: "家长去核实了——因为声称自己正规很容易，而证据才能区分真正可信的和只是听起来可信的。核查不等于对所有人都持怀疑态度；而是对自己公平。",
    },
    Talk: {
      body: "Your parent's first instinct was to bring someone else in. That's not them not trusting your judgement — it's knowing that some decisions are better made with backup. Two people together are harder to mislead than one.",
      bodyZh: "家长的第一本能是让别人参与进来。这不是不信任你的判断力——而是知道某些决定有人协助会更好。两个人在一起比一个人更难被误导。",
    },
  },
  neutral: {
    same: {
      body: "You both reached for the same kind of response. That shared instinct is a starting point — now talk about the details: how you'd do it, what you'd do if it didn't work, and what the line is for asking for help.",
      bodyZh: "你们都做出了相同类型的反应。这种共同的本能是一个起点——现在来讨论细节：怎么做，如果没效果怎么办，以及什么时候寻求帮助。",
    },
    diff: {
      body: "You each reached for something different — and between you, you covered more ground than either of you would alone. The family rule you write might draw on both instincts: what to do first, and what to do next.",
      bodyZh: "你们各自选择了不同的方式——而你们加在一起，覆盖的范围比任何一个人单独能做到的都要广。你们写下的家规或许可以借鉴两种本能：首先做什么，然后做什么。",
    },
  },
};

// ─── Public API ─────────────────────────────────────────────────────────────

export function translate(
  scenario: Scenario,
  parentAnswer: AnswerChoice,
  childAnswer: AnswerChoice
): TranslationResult {
  const script = scripts[scenario.id] ?? fallback;

  const childPathway = childAnswer.pathway;
  const parentPathway = parentAnswer.pathway;
  const aligned = parentPathway === childPathway;

  const forParentBody = script.forParent[childPathway] ?? fallback.forParent[childPathway];
  const forChildBody = script.forChild[parentPathway] ?? fallback.forChild[parentPathway];
  const neutralBody = aligned ? script.neutral.same : script.neutral.diff;

  // Surface a gentle grown-up note when the parent's stance is purely avoidant
  // but the child showed more prosocial courage.
  const hasGrownUpNote =
    parentPathway === "Stop" &&
    (childPathway === "Talk" || childPathway === "Think");

  return {
    forParent: {
      body: forParentBody.body,
      bodyZh: forParentBody.bodyZh,
      audience: "parent",
      hasGrownUpNote,
    },
    forChild: {
      body: forChildBody.body,
      bodyZh: forChildBody.bodyZh,
      audience: "child",
    },
    neutral: {
      body: neutralBody.body,
      bodyZh: neutralBody.bodyZh,
      audience: "both",
    },
  };
}
