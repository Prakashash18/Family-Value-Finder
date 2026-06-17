// Scenario card images keyed by scenario id.
// scenario-1 (The Group Chat) has no photo yet — falls back to ImagePlaceholder stripe.
import imgScenario2 from "@assets/scam_sms_mockup_1781607987380.png";
import imgScenario3 from "@assets/game_chat_scam_screenshot_1781607987379.png";
import imgScenario4 from "@assets/nric_phishing_scam_phone_1781607987379.png";

export const scenarioImages: Record<string, string> = {
  "scenario-2": imgScenario2,
  "scenario-3": imgScenario3,
  "scenario-4": imgScenario4,
};
