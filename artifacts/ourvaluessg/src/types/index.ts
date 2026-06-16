// Shared TypeScript types for OurValuesSG.
// Import from here — never redeclare in component files.

export type Mode = "family" | "solo";

export type Lang = "en" | "zh";

export interface Choice {
  id: string;
  text: string;
  textZh: string;
  statPct: number;
}

export interface Scenario {
  id: string;
  title: string;
  titleZh: string;
  setup: string;
  setupZh: string;
  question: string;
  questionZh: string;
  choices: Choice[];
  imagePlaceholder: string;
}

export interface Answer {
  choiceId: string;
  playerId: "parent" | "child";
}

export interface Pathway {
  id: "stop" | "think" | "check" | "talk";
  label: string;
  labelZh: string;
  description: string;
  descriptionZh: string;
}

export interface Rule {
  id: string;
  scenarioTitle: string;
  ruleText: string;
  date: string;
}

export interface SessionState {
  mode: Mode | null;
  scenarioId: string | null;
  parentChoiceId: string | null;
  childChoiceId: string | null;
  ruleText: string | null;
  customScenarioText: string | null;
  pendingCustomInput: string | null;
  pendingInputType: "text" | "image" | null;
}
