// Safety gate for user-submitted content.
// TODO: replace mock with real content-moderation + OCR API.

export type InputType = "text" | "image";

export interface SafetyResult {
  safe: boolean;
  extractedText: string;
  mappedScenarioId?: string;
  safeMessage?: string;
}

// Keyword blocklist — triggers redirect to a safe built-in scenario instead.
const HARMFUL_KEYWORDS = [
  "nude", "naked", "porn", "sex", "explicit", "gore",
  "violence", "kill", "bomb", "terrorist", "suicide", "self-harm",
];

// Closest built-in proxy for blocked content.
const MAPPED_SCENARIO_ID = "scenario-2"; // The Friendly Stranger

// Canned extraction for image uploads (no real OCR yet).
const IMAGE_EXTRACTION =
  "A message or notification appeared on screen with an unexpected request — it may ask you to click a link, confirm personal details, or contact someone you don't know.";

/**
 * Checks whether submitted text or image content is safe to use in a session.
 * Safe content is passed through as-is; unsafe content is redirected to the
 * closest built-in scenario for discussion.
 *
 * TODO: replace the delay + keyword check with a real moderation + OCR call.
 */
export async function safetyCheck(
  input: string,
  inputType: InputType
): Promise<SafetyResult> {
  await new Promise<void>((resolve) => setTimeout(resolve, 1800));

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
      safeMessage: "Let's not open this directly — here's a safe version to talk about instead.",
    };
  }

  return { safe: true, extractedText: input.trim() };
}
