// Re-export shim — LangContext is now part of SettingsContext.
// Existing imports continue to work unchanged.
export type { Lang } from "../types";
export { useLang, useT, SettingsProvider as LangProvider } from "./SettingsContext";
