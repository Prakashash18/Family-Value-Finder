import { useState } from "react";
import { useLocation } from "wouter";
import { useSession } from "../context/SessionContext";
import { useT } from "../context/LangContext";
import { Button } from "../components/Button";

export function RuleScreen() {
  const [, setLocation] = useLocation();
  const { setRuleText } = useSession();
  const t = useT();
  const [input, setInput] = useState("");

  function sign() {
    const trimmed = input.trim();
    if (!trimmed) return;
    setRuleText(trimmed);
    setLocation("/done");
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col gap-6 pb-4">
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-3">
            {t.rule.label}
          </p>
          <h1 className="font-serif text-3xl text-foreground leading-tight">
            {t.rule.heading}
          </h1>
        </div>

        <div className="bg-card text-card-foreground rounded-[24px] soft-shadow p-6 flex flex-col gap-4">
          <p className="font-serif text-lg text-card-foreground leading-snug">
            {t.rule.prompt}
          </p>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="rule-input"
              className="font-sans text-xs uppercase tracking-widest text-muted-foreground"
            >
              {t.rule.inputLabel}
            </label>
            <textarea
              id="rule-input"
              data-testid="rule-input"
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.rule.placeholder}
              className={[
                "w-full bg-background/30 text-card-foreground font-sans text-base leading-relaxed",
                "rounded-[12px] px-4 py-3 resize-none outline-none",
                "placeholder:text-muted-foreground/50",
                "border-2 border-transparent focus:border-primary/50 transition-colors",
              ].join(" ")}
            />
          </div>
        </div>

        <p className="font-sans text-sm text-foreground/40 leading-relaxed px-1">
          {t.rule.hint}
        </p>
      </div>

      <div className="pt-4">
        <Button
          variant="primary"
          fullWidth
          disabled={!input.trim()}
          onClick={sign}
          data-testid="button-sign"
        >
          {t.rule.cta}
        </Button>
      </div>
    </div>
  );
}
