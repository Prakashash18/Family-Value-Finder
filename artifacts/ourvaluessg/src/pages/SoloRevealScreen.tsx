import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { Button } from "../components/Button";

export function SoloRevealScreen() {
  const [, setLocation] = useLocation();
  const { state } = useSession();
  const t = useT();
  const { lang } = useLang();

  const scenario = scenarios.find((s) => s.id === state.scenarioId);
  const chosenId = state.parentChoiceId;

  if (!scenario || !chosenId) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <p className="font-sans text-foreground/45">{t.reveal.noData}</p>
        <Button variant="secondary" onClick={() => setLocation("/scenario")} data-testid="button-back">
          {t.reveal.startOver}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto flex flex-col gap-6 pb-4">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-widest text-primary mb-3">
            {t.soloReveal.label}
          </p>
          <h1 className="font-serif text-3xl text-foreground leading-tight">
            Here's how families usually <span className="text-primary">split</span> on this.
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          {scenario.choices.map((choice) => {
            const isChosen = choice.id === chosenId;
            const choiceText = lang === "zh" ? choice.textZh : choice.text;

            return (
              <div
                key={choice.id}
                data-testid={`solo-bar-${choice.id}`}
                className={[
                  "bg-card text-card-foreground rounded-[20px] soft-shadow overflow-hidden",
                  isChosen ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "",
                ].join(" ")}
              >
                {isChosen && <div className="h-[3px] w-full bg-primary" />}
                <div className="px-5 pt-4 pb-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className={[
                      "font-sans text-sm leading-relaxed flex-1",
                      isChosen ? "text-primary font-medium" : "text-card-foreground",
                    ].join(" ")}>
                      {choiceText}
                    </p>
                    {isChosen && (
                      <span className="font-sans text-[9px] uppercase tracking-widest text-primary whitespace-nowrap pt-0.5 shrink-0">
                        {t.soloReveal.yourAnswer}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-[5px] bg-foreground/8 rounded-full overflow-hidden">
                      <div
                        className={[
                          "h-full rounded-full transition-all",
                          isChosen ? "bg-primary" : "bg-foreground/20",
                        ].join(" ")}
                        style={{ width: `${choice.statPct}%` }}
                      />
                    </div>
                    <span className="font-sans text-xs text-muted-foreground shrink-0 w-8 text-right">
                      {choice.statPct}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="font-sans text-xs text-foreground/30 text-center leading-relaxed px-2">
          {t.soloReveal.families}
        </p>
      </div>

      <div className="pt-4">
        <Button variant="primary" fullWidth onClick={() => setLocation("/talk")} data-testid="button-talk">
          {t.soloReveal.cta}
        </Button>
      </div>
    </div>
  );
}
