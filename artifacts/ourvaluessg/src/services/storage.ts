// Persistent storage for saved family rules.
// All read/write to localStorage is funnelled through this module.

import type { Rule } from "../types";

export type SavedRule = Rule; // public alias kept for backward compatibility

const RULES_KEY = "ourvaluessg_rules";

export function getSavedRules(): SavedRule[] {
  try {
    const stored = localStorage.getItem(RULES_KEY);
    return stored ? (JSON.parse(stored) as SavedRule[]) : [];
  } catch {
    return [];
  }
}

export function saveRule(rule: SavedRule): void {
  const rules = getSavedRules();
  rules.push(rule);
  try {
    localStorage.setItem(RULES_KEY, JSON.stringify(rules));
  } catch {}
}

export function formatRuleDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-SG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateString));
}
