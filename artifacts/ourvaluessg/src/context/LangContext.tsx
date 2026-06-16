import { createContext, useContext, useState, ReactNode } from "react";
import { translations } from "../lib/i18n";

export type Lang = "en" | "zh";

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LANG_KEY = "ourvaluessg_lang";

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      return stored === "zh" ? "zh" : "en";
    } catch {
      return "en";
    }
  });

  function setLang(l: Lang) {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}

export function useT() {
  const { lang } = useLang();
  return translations[lang];
}
