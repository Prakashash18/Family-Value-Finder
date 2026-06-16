export type ActionPathway = "Stop" | "Think" | "Check" | "Talk";

export interface AnswerChoice {
  id: string;
  text: string;
  pathway: ActionPathway;
}

export interface Scenario {
  id: string;
  title: string;
  setup: string;
  imagePlaceholder: string;
  question: string;
  choices: [AnswerChoice, AnswerChoice, AnswerChoice, AnswerChoice];
}

export const scenarios: Scenario[] = [
  {
    id: "scenario-1",
    title: "The $500 Prize",
    setup:
      `An SMS arrives from an unknown number: "Congrats! You have won $500 in the SG100 Lucky Draw. Tap here to claim your reward before it expires at midnight: go.sg-lucky100.com/claim." You don't remember entering any lucky draw, but $500 is a lot of money and the link looks official.`,
    imagePlaceholder: "SMS message screenshot with prize notification",
    question: "What would you do?",
    choices: [
      {
        id: "s1-c1",
        text: "Don't tap anything yet — something feels off about a prize you never entered for.",
        pathway: "Stop",
      },
      {
        id: "s1-c2",
        text: `Search online for "SG100 Lucky Draw" to see if it's a real promotion before doing anything.`,
        pathway: "Check",
      },
      {
        id: "s1-c3",
        text: "Forward the SMS to a family member and ask if they've heard of this draw.",
        pathway: "Talk",
      },
      {
        id: "s1-c4",
        text: "Read the message again carefully — the link domain doesn't match any official .gov.sg site.",
        pathway: "Think",
      },
    ],
  },
  {
    id: "scenario-2",
    title: "The Friendly Stranger",
    setup:
      `You're playing Mobile Legends when a player with a high-rank badge messages you: "You're so good! I have rare skins to trade — way better than the shop. Add me on Telegram and I'll send you the details." They seem genuinely friendly and the offer sounds exciting.`,
    imagePlaceholder: "In-game chat showing a friendly message from a stranger",
    question: "What would you do?",
    choices: [
      {
        id: "s2-c1",
        text: "Pause before moving to Telegram — trades outside the official game are not protected if something goes wrong.",
        pathway: "Think",
      },
      {
        id: "s2-c2",
        text: "Don't respond or move to another app — legitimate trades happen inside the game, not on private chats.",
        pathway: "Stop",
      },
      {
        id: "s2-c3",
        text: "Look up their username and profile to see if other players have reported them.",
        pathway: "Check",
      },
      {
        id: "s2-c4",
        text: "Tell a parent or older sibling about the offer and ask what they think before you do anything.",
        pathway: "Talk",
      },
    ],
  },
  {
    id: "scenario-3",
    title: "It Already Happened",
    setup:
      `You were scrolling a news article when a pop-up flashed and your finger slipped — you tapped it. Now you're on a page you don't recognise that says "Your account has been flagged. Verify your identity to avoid suspension" and is asking for your IC number. Your heart is pounding.`,
    imagePlaceholder: "Suspicious webpage asking for IC number after accidental tap",
    question: "What would you do?",
    choices: [
      {
        id: "s3-c1",
        text: "Close the tab immediately and don't enter anything — you haven't given them any information yet.",
        pathway: "Stop",
      },
      {
        id: "s3-c2",
        text: "Look at the URL bar: the address is a random string of letters, not a government or bank site.",
        pathway: "Think",
      },
      {
        id: "s3-c3",
        text: "Run a quick search on the page's web address to find out if others have flagged it as a scam.",
        pathway: "Check",
      },
      {
        id: "s3-c4",
        text: "Tell a parent or trusted adult straight away — even if you feel embarrassed about tapping the link.",
        pathway: "Talk",
      },
    ],
  },
];
