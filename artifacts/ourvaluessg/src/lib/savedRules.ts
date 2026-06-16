export interface SavedRule {
  id: string;
  scenarioTitle: string;
  ruleText: string;
  date: string;
}

const RULES_KEY = "ourvaluessg_rules";

export function getSavedRules(): SavedRule[] {
  try {
    const stored = localStorage.getItem(RULES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveRule(rule: SavedRule): void {
  const rules = getSavedRules();
  rules.push(rule);
  localStorage.setItem(RULES_KEY, JSON.stringify(rules));
}

export function formatRuleDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-SG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}
