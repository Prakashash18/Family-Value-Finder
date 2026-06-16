import { useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { scenarios, genericChoices, CUSTOM_SCENARIO_ID } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { Button } from "../components/Button";
import { appendHistoryEvent } from "../lib/sessionHistory";

export function RevealScreen() {
  const [, setLocation] = useLocation();
  const { state } = useSession();
  const t = useT();
  const { lang } = useLang();
  const recordedRef = useRef(false);

  const isCustom = state.scenarioId === CUSTOM_SCENARIO_ID;
  const builtIn = scenarios.find((s) => s.id === state.scenarioId);
  const choices = isCustom ? genericChoices : (builtIn?.choices ?? genericChoices);

  const parentChoice = choices.find((c) => c.id === state.parentChoiceId);
  const childChoice = choices.find((c) => c.id === state.childChoiceId);

  // Record anonymised reveal event once per mount — family mode only
  useEffect(() => {
    if (recordedRef.current) return;
    if (state.mode !== "family") return;
    if (!state.scenarioId || !state.parentChoiceId || !state.childChoiceId) return;
    recordedRef.current = true;
    appendHistoryEvent({
      type: "reveal",
      scenarioId: state.scenarioId,
      mismatched: state.parentChoiceId !== state.childChoiceId,
      mode: "family",
      timestamp: new Date().toISOString(),
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!parentChoice || !childChoice) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
        <p className="font-sans text-foreground/50">{t.reveal.noData}</p>
        <Button variant="secondary" onClick={() => setLocation("/scenario")} data-testid="button-back">
          {t.reveal.startOver}
        </Button>
      </div>
    );
  }

  const matched = parentChoice.id === childChoice.id;
  const parentText = lang === "zh" ? parentChoice.textZh : parentChoice.text;
  const childText = lang === "zh" ? childChoice.textZh : childChoice.text;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto flex flex-col gap-6 pb-4">

        {matched ? (
          <>
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-primary mb-3">
                {t.reveal.alignedLabel}
              </p>
              <h1 className="font-serif text-4xl text-foreground leading-tight">
                {t.reveal.alignedHeading}
              </h1>
            </div>

            <div className="bg-card text-card-foreground rounded-[24px] soft-shadow p-6 flex flex-col gap-3">
              <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                {t.reveal.alignedBoth}
              </span>
              <p className="font-sans text-base leading-relaxed text-card-foreground">
                {parentText}
              </p>
            </div>

            <p className="font-sans text-base text-foreground/60 leading-relaxed">
              {t.reveal.alignedNext}
            </p>
          </>
        ) : (
          <>
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-primary mb-3">
                {t.reveal.diffLabel}
              </p>
              <h1 className="font-serif text-4xl text-foreground leading-tight">
                {t.reveal.diffHeading}
              </h1>
            </div>

            <div className="flex flex-col gap-3">
              <div
                data-testid="parent-answer-card"
                className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden"
              >
                <div className="h-[3px] w-full bg-primary" />
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-sans text-xs uppercase tracking-widest text-primary">
                    {t.reveal.diffParent}
                  </span>
                  <p className="font-sans text-base leading-relaxed text-card-foreground">
                    {parentText}
                  </p>
                </div>
              </div>

              <div
                data-testid="child-answer-card"
                className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden"
              >
                <div className="h-[3px] w-full bg-foreground/20" />
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                    {t.reveal.diffChild}
                  </span>
                  <p className="font-sans text-base leading-relaxed text-card-foreground">
                    {childText}
                  </p>
                </div>
              </div>
            </div>

            <p className="font-sans text-base text-foreground/60 leading-relaxed">
              {t.reveal.diffNext}
            </p>
          </>
        )}
      </div>

      <div className="pt-4">
        <Button
          variant="primary"
          fullWidth
          onClick={() => setLocation("/talk")}
          data-testid="button-talk"
        >
          {t.reveal.cta}
        </Button>
      </div>
    </div>
  );
}
