// Semantic scenario matcher for user-submitted content.
// TODO: replace mock with SEA-LION / LLM classification.

import type { Scenario } from "../types";
import { scenarios } from "../data/scenarios";

/**
 * Maps free-text input to the closest built-in scenario.
 * Currently returns the first scenario as a placeholder.
 *
 * TODO: replace with a real LLM call (SEA-LION or OpenAI) that classifies
 * the extracted text into one of the built-in scenario categories, or
 * returns CUSTOM_SCENARIO_ID if no match is found.
 */
export async function matchToScenario(_text: string): Promise<Scenario> {
  await new Promise<void>((resolve) => setTimeout(resolve, 500));
  return scenarios[0];
}
