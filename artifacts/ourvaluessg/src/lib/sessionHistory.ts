// Anonymised, aggregate-only event log.
// Only behavioural signals are stored — never scenario content, message text, or answer text.

const HISTORY_KEY = "ourvaluessg_history";

export interface RevealEvent {
  type: "reveal";
  scenarioId: string;   // e.g. "scenario-1" or "custom" — never the scenario text
  mismatched: boolean;  // true when parent and child chose differently
  mode: "family" | "solo";
  timestamp: string;    // ISO string
}

export interface RuleEvent {
  type: "ruleAgreed";
  scenarioId: string;
  timestamp: string;
}

export type HistoryEvent = RevealEvent | RuleEvent;

export function appendHistoryEvent(event: HistoryEvent): void {
  try {
    const existing = getHistory();
    existing.push(event);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(existing));
  } catch {
    // localStorage unavailable — silently skip
  }
}

export function getHistory(): HistoryEvent[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as HistoryEvent[]) : [];
  } catch {
    return [];
  }
}

export interface InsightsData {
  totalFamilySessions: number;
  misalignedCount: number;
  misalignmentRate: number;        // 0–100, rounded integer
  mostCommonGapId: string | null;  // scenarioId of top-mismatch scenario
  rulesAgreedCount: number;
}

export function computeInsights(): InsightsData {
  const history = getHistory();

  const familyReveals = history.filter(
    (e): e is RevealEvent => e.type === "reveal" && e.mode === "family"
  );
  const misaligned = familyReveals.filter((e) => e.mismatched);

  const ruleEvents = history.filter((e) => e.type === "ruleAgreed");

  // Most-common gap: scenarioId with most mismatches
  const mismatchCounts: Record<string, number> = {};
  for (const e of misaligned) {
    mismatchCounts[e.scenarioId] = (mismatchCounts[e.scenarioId] ?? 0) + 1;
  }
  const mostCommonGapId =
    Object.keys(mismatchCounts).sort(
      (a, b) => mismatchCounts[b] - mismatchCounts[a]
    )[0] ?? null;

  const total = familyReveals.length;
  return {
    totalFamilySessions: total,
    misalignedCount: misaligned.length,
    misalignmentRate: total > 0 ? Math.round((misaligned.length / total) * 100) : 0,
    mostCommonGapId,
    rulesAgreedCount: ruleEvents.length,
  };
}
