export interface FacilitatorStep {
  name: string;
  hint: string;
  script: string[];
}

export const FACILITATOR_STEPS: Record<string, FacilitatorStep> = {
  "/": {
    name: "Welcome",
    hint: "Set the tone",
    script: [
      `"Welcome! Today we're going to explore some situations that happen online — there are no right or wrong answers here, just honest ones."`,
      `"Everything shared stays in this room. The goal is simply to understand each other a little better."`,
      "Let the family settle before starting. Don't rush to the button.",
    ],
  },
  "/scenario": {
    name: "Scenario choice",
    hint: "Let them choose freely",
    script: [
      "Let the family browse and decide without guidance unless they're stuck.",
      `If they're unsure: "There's no best one — just pick whichever feels interesting to talk about."`,
      "If they want to use their own message, guide them to 'Or bring your own' near the bottom.",
    ],
  },
  "/play/parent": {
    name: "Parent's turn",
    hint: "Give quiet reading time",
    script: [
      `"Take your time reading — there's no rush."`,
      "Remind the parent their answer is private until both have answered.",
      "Stay neutral. Don't react to whichever choice they're considering.",
    ],
  },
  "/play/pass": {
    name: "Passing the phone",
    hint: "Step back for the handoff",
    script: [
      "This is a private family moment. Step slightly away if that feels appropriate.",
      `"Hand the phone to [child's name] without showing your answer — that's part of it."`,
    ],
  },
  "/play/child": {
    name: "Child's turn",
    hint: "Give the child space",
    script: [
      "Give the child room to read without anyone hovering or watching.",
      `"Take your time — there's no wrong answer here."`,
      `If the child looks anxious: "This is just a what-would-you-do — it's not a test."`,
    ],
  },
  "/reveal": {
    name: "Reveal",
    hint: "Sit with whatever comes up",
    script: [
      `If they match: "You're already on the same page here — that's great to see."`,
      `If they differ: "Different reactions are completely normal. This is exactly what we're here to explore."`,
      "Don't rush to resolve any tension — let it breathe before moving on.",
    ],
  },
  "/solo-reveal": {
    name: "Solo reveal",
    hint: "Contextualise with the data",
    script: [
      `"Here's how other families across Singapore typically respond to this situation."`,
      `Use the bars to open conversation: "Does anything here surprise you?"`,
      "Avoid framing the majority choice as the 'right' one.",
    ],
  },
  "/talk": {
    name: "Guided conversation",
    hint: "Hold space — don't steer",
    script: [
      "Your role here is to hold space, not lead the discussion.",
      "Read each prompt aloud together if the family prefers.",
      `If conversation stalls: "What do you think would actually happen next in real life?"`,
    ],
  },
  "/rule": {
    name: "Rule-making",
    hint: "Let the child own the words",
    script: [
      `"[Child's name], you get to finish this sentence in your own words."`,
      `Encourage specificity: "What exactly would your family do — call someone, close the app?"`,
      `If stuck: "There's no perfect answer — just something you'll both actually remember."`,
    ],
  },
  "/done": {
    name: "Done",
    hint: "Close the session warmly",
    script: [
      `"You've just made a real family decision together — that matters a lot."`,
      "Suggest they save or screenshot their rule as a reminder.",
      "If time allows, offer to explore a second scenario.",
    ],
  },
  "/custom/check": {
    name: "Safety check",
    hint: "Monitor the result",
    script: [
      "The app is screening the submitted content automatically.",
      "If the content is flagged, it will redirect to a safe built-in scenario.",
      "If the family seems unsettled by what they pasted, this is a good moment for a Safety Pause.",
    ],
  },
};

export function getStep(path: string): FacilitatorStep {
  return (
    FACILITATOR_STEPS[path] ?? {
      name: "In session",
      hint: "",
      script: ["Follow the family's lead at this step."],
    }
  );
}
