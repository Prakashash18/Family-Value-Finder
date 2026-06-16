// TODO: replace with real content-moderation + OCR API

export type InputType = "text" | "image";

export interface SafetyResult {
  safe: boolean;
  extractedText: string;
  mappedScenarioId?: string;
  safeMessage?: string;
}

// Tiny blocklist — keywords that indicate content unsuitable for direct discussion
const HARMFUL_KEYWORDS = [
  "nude", "naked", "porn", "sex", "explicit", "gore",
  "violence", "kill", "bomb", "terrorist", "suicide", "self-harm",
];

// Maps blocked content category to the closest built-in scenario for discussion
const MAPPED_SCENARIO_ID = "scenario-2"; // Friendly Stranger is the closest proxy

// Canned extraction for image uploads (no real OCR yet)
const IMAGE_EXTRACTION =
  "A message or notification appeared on screen with an unexpected request — it may ask you to click a link, confirm personal details, or contact someone you don't know.";

export async function safetyCheck(
  input: string,
  inputType: InputType
): Promise<SafetyResult> {
  // TODO: replace delay + mock logic with real API call
  await new Promise<void>((resolve) => setTimeout(resolve, 1800));

  // For image uploads, use canned extraction
  if (inputType === "image") {
    return { safe: true, extractedText: IMAGE_EXTRACTION };
  }

  const lower = input.toLowerCase();
  const isHarmful = HARMFUL_KEYWORDS.some((kw) => lower.includes(kw));

  if (isHarmful) {
    return {
      safe: false,
      extractedText: input,
      mappedScenarioId: MAPPED_SCENARIO_ID,
      safeMessage:
        "Let's not open this directly — here's a safe version to talk about instead.",
    };
  }

  return { safe: true, extractedText: input.trim() };
}
