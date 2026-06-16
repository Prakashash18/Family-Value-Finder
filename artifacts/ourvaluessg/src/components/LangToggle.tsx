import { useLang } from "../context/LangContext";

export function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center gap-0 rounded-full border border-foreground/20 overflow-hidden self-end">
      <button
        onClick={() => setLang("en")}
        className={[
          "px-3 py-1 font-sans text-xs font-semibold transition-colors",
          lang === "en"
            ? "bg-primary text-primary-foreground"
            : "bg-transparent text-foreground/50 hover:text-foreground/70",
        ].join(" ")}
        data-testid="lang-en"
      >
        EN
      </button>
      <button
        onClick={() => setLang("zh")}
        className={[
          "px-3 py-1 font-sans text-xs font-semibold transition-colors",
          lang === "zh"
            ? "bg-primary text-primary-foreground"
            : "bg-transparent text-foreground/50 hover:text-foreground/70",
        ].join(" ")}
        data-testid="lang-zh"
      >
        中文
      </button>
    </div>
  );
}
