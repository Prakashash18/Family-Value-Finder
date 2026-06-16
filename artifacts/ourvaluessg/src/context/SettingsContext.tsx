// Single settings context covering language preference and facilitator mode.
// Replaces the separate LangContext + FacilitatorContext that existed before.
// LangContext.tsx and FacilitatorContext.tsx are now thin re-export shims.

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations } from "../lib/i18n";
import type { Lang } from "../types";

const LANG_KEY = "ourvaluessg_lang";
const FACILITATOR_KEY = "ourvaluessg_facilitator";

interface SettingsContextType {
  // Language
  lang: Lang;
  setLang: (lang: Lang) => void;
  // Facilitator mode
  isFacilitator: boolean;
  isPaused: boolean;
  toggleFacilitator: () => void;
  startPause: () => void;
  endPause: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      return stored === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });

  const [isFacilitator, setIsFacilitator] = useState<boolean>(() => {
    try {
      return localStorage.getItem(FACILITATOR_KEY) === "true";
    } catch {
      return false;
    }
  });

  const [isPaused, setIsPaused] = useState(false);

  function setLang(l: Lang) {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }

  useEffect(() => {
    try {
      localStorage.setItem(FACILITATOR_KEY, String(isFacilitator));
    } catch {}
    if (!isFacilitator) setIsPaused(false);
  }, [isFacilitator]);

  const toggleFacilitator = () => setIsFacilitator((v) => !v);
  const startPause = () => setIsPaused(true);
  const endPause = () => setIsPaused(false);

  return (
    <SettingsContext.Provider
      value={{ lang, setLang, isFacilitator, isPaused, toggleFacilitator, startPause, endPause }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

function useSettings(): SettingsContextType {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}

// Named hooks — exported here and re-exported by the legacy shim files
export function useLang() {
  const { lang, setLang } = useSettings();
  return { lang, setLang };
}

export function useT() {
  const { lang } = useSettings();
  return translations[lang];
}

export function useFacilitator() {
  const { isFacilitator, isPaused, toggleFacilitator, startPause, endPause } = useSettings();
  return { isFacilitator, isPaused, toggleFacilitator, startPause, endPause };
}
