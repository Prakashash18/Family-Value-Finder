// Re-export shim — implementation moved to src/services/insights.ts
export type { RevealEvent, RuleEvent, HistoryEvent, InsightsData } from "../services/insights";
export { appendHistoryEvent, getHistory, computeInsights } from "../services/insights";
