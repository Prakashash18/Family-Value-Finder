import { useState } from "react";
import { useLocation } from "wouter";
import { scenarios, genericChoices, CUSTOM_SCENARIO_ID } from "../data/scenarios";
import { scenarioImages } from "../data/scenarioImages";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { Button } from "../components/Button";
import { ImagePlaceholder } from "../components/ImagePlaceholder";

export function ChildTurnScreen() {
  const [, setLocation] = useLocation();
  const { state, setChildChoice } = useSession();
  const t = useT();
  const { lang } = useLang();
  const [selected, setSelected] = useState<string | null>(null);

  const isCustom = state.scenarioId === CUSTOM_SCENARIO_ID;
  const builtIn = scenarios.find((s) => s.id === state.scenarioId);
  const choices = isCustom ? genericChoices : (builtIn?.choices ?? genericChoices);

  const scenarioTitle = isCustom ? t.customInput.yourSituation
    : lang === "zh" ? (builtIn?.titleZh ?? "") : (builtIn?.title ?? "");
  const scenarioSetup = isCustom ? (state.customScenarioText ?? "")
    : lang === "zh" ? (builtIn?.setupZh ?? "") : (builtIn?.setup ?? "");
  const scenarioQuestion = isCustom ? t.customInput.genericQuestion
    : lang === "zh" ? (builtIn?.questionZh ?? "") : (builtIn?.question ?? "");
  const imagePlaceholderLabel = !isCustom ? (builtIn?.imagePlaceholder ?? "") : "";
  const imageSrc = !isCustom && state.scenarioId ? scenarioImages[state.scenarioId] : undefined;

  if (!isCustom && !builtIn) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <p className="font-sans text-foreground/50">{t.reveal.noData}</p>
        <Button variant="secondary" onClick={() => setLocation("/scenario")} data-testid="button-back">{t.nav.back}</Button>
      </div>
    );
  }

  function confirm() {
    if (!selected) return;
    setChildChoice(selected);
    setLocation("/reveal");
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto flex flex-col gap-5 pb-4">
        <div className="flex items-center gap-3">
          <span
            data-testid="player-chip-child"
            className="inline-flex items-center px-3 py-1.5 rounded-full border border-foreground/25 text-foreground/60 font-sans text-[10px] font-semibold tracking-widest uppercase"
          >
            {t.child.chip}
          </span>
          <span className="font-sans text-xs text-foreground/35">{t.child.yourTurn}</span>
        </div>

        <h2 className="font-serif text-2xl text-foreground leading-snug">{scenarioTitle}</h2>

        <div className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden">
          {imagePlaceholderLabel && (
            <ImagePlaceholder
              label={imagePlaceholderLabel}
              height={160}
              src={imageSrc}
              className="rounded-none"
            />
          )}
          <div className="px-6 py-5">
            <p className="font-sans text-base leading-relaxed text-card-foreground">{scenarioSetup}</p>
          </div>
        </div>

        <p className="font-serif text-lg text-foreground italic leading-snug">{scenarioQuestion}</p>

        <div className="flex flex-col gap-3">
          {choices.map((choice) => {
            const isSelected = selected === choice.id;
            const choiceText = lang === "zh" ? choice.textZh : choice.text;
            return (
              <button
                key={choice.id}
                data-testid={`choice-${choice.id}`}
                onClick={() => setSelected(choice.id)}
                className={[
                  "w-full text-left rounded-[18px] px-5 py-4 min-h-[56px] font-sans text-sm leading-relaxed transition-all active:scale-[0.985]",
                  isSelected
                    ? "bg-card border-2 border-primary text-primary soft-shadow"
                    : "bg-card border-2 border-transparent text-card-foreground soft-shadow hover:border-card-foreground/15",
                ].join(" ")}
              >
                {choiceText}
              </button>
            );
          })}
        </div>

        <p className="font-sans text-xs text-foreground/30 text-center leading-relaxed">{t.child.privacy}</p>
      </div>

      <div className="pt-4">
        <Button variant="primary" fullWidth disabled={!selected} onClick={confirm} data-testid="button-lock-in">
          {t.child.lockIn}
        </Button>
      </div>
    </div>
  );
}
