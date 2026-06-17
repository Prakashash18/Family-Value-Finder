// Scenario engine — selects the active scenario for the current week.
// TODO: real closed-loop feed (crowd-sourced + curated Singapore-specific situations,
//       moderated and rotated by IMDA / partner team on a weekly cadence).

import { scenarios } from "../data/scenarios";
import type { Scenario } from "../types";

/** ISO week number (1-53) for a given date. */
function isoWeekNumber(date: Date): number {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const jan4 = new Date(d.getFullYear(), 0, 4);
  return (
    1 +
    Math.round(
      ((d.getTime() - jan4.getTime()) / 86400000 -
        3 +
        ((jan4.getDay() + 6) % 7)) /
        7
    )
  );
}

/**
 * Returns the scenario featured this week.
 * Uses (week - 1) so ISO week 1 maps to index 0 (the flagship cyberbullying
 * scenario), rotating through the full library each subsequent week.
 */
export function getTodaysScenario(): Scenario {
  const week = isoWeekNumber(new Date());
  return scenarios[(week - 1) % scenarios.length];
}

/**
 * Returns a specific scenario by id, or undefined if not found.
 */
export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}
