// Scenario card images keyed by scenario id.
// Import here so screens only need to look up by id.
import imgScenario1 from "@assets/scam_sms_mockup_1781607987380.png";
import imgScenario2 from "@assets/game_chat_scam_screenshot_1781607987379.png";
import imgScenario3 from "@assets/nric_phishing_scam_phone_1781607987379.png";

export const scenarioImages: Record<string, string> = {
  "scenario-1": imgScenario1,
  "scenario-2": imgScenario2,
  "scenario-3": imgScenario3,
};
