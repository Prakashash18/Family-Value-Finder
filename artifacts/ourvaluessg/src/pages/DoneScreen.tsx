import { useState } from "react";
import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { Button } from "../components/Button";
import { saveRule, formatRuleDate } from "../lib/savedRules";
import { appendHistoryEvent } from "../lib/sessionHistory";

export function DoneScreen() {
  const [, setLocation] = useLocation();
  const { state, resetRound } = useSession();
  const t = useT();
  const { lang } = useLang();
  const [saved, setSaved] = useState(false);

  const scenario = scenarios.find((s) => s.id === state.scenarioId);
  const today = new Date().toISOString();

  function handleSave() {
    if (saved || !state.ruleText) return;
    if (scenario) {
      saveRule({
        id: crypto.randomUUID(),
        scenarioTitle: scenario.title,
        ruleText: state.ruleText,
        date: today,
      });
    }
    // Record anonymised signal — only that a rule was agreed, never its content
    appendHistoryEvent({
      type: "ruleAgreed",
      scenarioId: state.scenarioId ?? "unknown",
      timestamp: today,
    });
    setSaved(true);
  }

  function handleTryAnother() {
    resetRound();
    setLocation("/scenario");
  }

  const ruleText = state.ruleText ?? "—";
  const scenarioTitle = lang === "zh"
    ? (scenario?.titleZh ?? t.done.scenarioLabel)
    : (scenario?.title ?? t.done.scenarioLabel);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto flex flex-col gap-6 pb-4">
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-3">
            {t.done.label}
          </p>
          <h1 className="font-serif text-3xl text-foreground leading-tight">
            {t.done.heading}
          </h1>
        </div>

        <div
          data-testid="rule-certificate"
          className="bg-card text-card-foreground rounded-[24px] soft-shadow border border-card-foreground/10 overflow-hidden"
        >
          <div className="h-[4px] w-full bg-primary" />
          <div className="p-7 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                {t.done.scenarioLabel}
              </span>
              <span className="font-sans text-sm text-card-foreground">
                {scenarioTitle}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                {t.done.ruleLabel}
              </span>
              <p className="font-serif text-xl text-card-foreground leading-snug">
                {t.done.rulePrefix} {ruleText}
              </p>
            </div>

            <div className="h-[1px] w-full bg-card-foreground/10" />

            <div className="flex items-end justify-between">
              <span className="font-sans text-xs text-muted-foreground">
                {t.done.signed}
              </span>
              <span className="font-sans text-xs text-muted-foreground">
                {formatRuleDate(today)}
              </span>
            </div>
          </div>
        </div>

        {saved && (
          <p
            data-testid="saved-confirmation"
            className="font-sans text-sm text-primary text-center"
          >
            {t.done.savedMsg}
          </p>
        )}
      </div>

      <div className="pt-4 flex flex-col gap-3">
        <Button
          variant="primary"
          fullWidth
          disabled={saved}
          onClick={handleSave}
          data-testid="button-save"
        >
          {saved ? t.done.saved : t.done.save}
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={handleTryAnother}
          data-testid="button-try-another"
          className="!border-foreground/20 !text-foreground"
        >
          {t.done.tryAnother}
        </Button>
      </div>
    </div>
  );
}
