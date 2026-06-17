// Single settings context covering language preference, facilitator mode,
// and workshop mode. LangContext.tsx and FacilitatorContext.tsx are thin shims.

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
  // Workshop mode (superset of facilitator)
  isWorkshop: boolean;
  workshopStage: number;
  enterWorkshop: () => void;
  exitWorkshop: () => void;
  setWorkshopStage: (stage: number) => void;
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
  const [isWorkshop, setIsWorkshop] = useState(false);
  const [workshopStage, setWorkshopStageState] = useState(0);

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
    if (!isFacilitator) {
      setIsPaused(false);
      setIsWorkshop(false);
      setWorkshopStageState(0);
    }
  }, [isFacilitator]);

  const toggleFacilitator = () => setIsFacilitator((v) => !v);
  const startPause = () => setIsPaused(true);
  const endPause = () => setIsPaused(false);

  const enterWorkshop = () => {
    setIsFacilitator(true);
    setIsWorkshop(true);
    setWorkshopStageState(0);
  };

  const exitWorkshop = () => {
    setIsWorkshop(false);
    setWorkshopStageState(0);
    setIsFacilitator(false);
  };

  const setWorkshopStage = (stage: number) => setWorkshopStageState(stage);

  return (
    <SettingsContext.Provider
      value={{
        lang, setLang,
        isFacilitator, isPaused, toggleFacilitator, startPause, endPause,
        isWorkshop, workshopStage, enterWorkshop, exitWorkshop, setWorkshopStage,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextType {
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
