import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { safetyCheck } from "../lib/safetyCheck";
import { useSession } from "../context/SessionContext";
import { useT } from "../context/LangContext";
import { scenarios } from "../data/scenarios";
import { Button } from "../components/Button";

type Phase = "checking" | "safe" | "blocked";

interface BlockedState {
  message: string;
  mappedScenarioId: string;
}

export function CustomCheckScreen() {
  const [, setLocation] = useLocation();
  const { state, setCustomScenario, setScenario } = useSession();
  const t = useT();
  const [phase, setPhase] = useState<Phase>("checking");
  const [blocked, setBlocked] = useState<BlockedState | null>(null);

  useEffect(() => {
    const input = state.pendingCustomInput;
    const type = state.pendingInputType;

    if (!input || !type) {
      setLocation("/scenario");
      return;
    }

    safetyCheck(input, type).then((result) => {
      if (result.safe) {
        setCustomScenario(result.extractedText);
        setPhase("safe");
      } else {
        setBlocked({
          message: result.safeMessage ?? t.customInput.unsafeMessage,
          mappedScenarioId: result.mappedScenarioId ?? "scenario-1",
        });
        setPhase("blocked");
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function proceedSafe() {
    setLocation("/play/parent");
  }

  function proceedMapped() {
    if (blocked?.mappedScenarioId) {
      setScenario(blocked.mappedScenarioId);
    }
    setLocation("/play/parent");
  }

  const mappedScenario = blocked
    ? scenarios.find((s) => s.id === blocked.mappedScenarioId)
    : null;

  if (phase === "checking") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <div>
          <p className="font-serif text-2xl text-foreground leading-tight mb-2">
            {t.customInput.checking}
          </p>
          <p className="font-sans text-sm text-foreground/50">
            {t.customInput.checkingSub}
          </p>
        </div>
      </div>
    );
  }

  if (phase === "safe") {
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex flex-col justify-center gap-6">
          <div className="w-16 h-[1px] bg-primary/40" />
          <div>
            <p className="font-sans text-xs uppercase tracking-widest text-primary mb-3">
              {t.customInput.safeHeading}
            </p>
            <h1 className="font-serif text-3xl text-foreground leading-tight mb-3">
              {t.customInput.yourSituation}
            </h1>
            <p className="font-sans text-sm text-foreground/50">
              {t.customInput.safeSub}
            </p>
          </div>

          <div className="bg-card text-card-foreground rounded-[24px] soft-shadow p-6">
            <p className="font-sans text-sm leading-relaxed text-card-foreground line-clamp-6">
              {state.customScenarioText}
            </p>
          </div>
        </div>

        <div className="pt-4">
          <Button
            variant="primary"
            fullWidth
            onClick={proceedSafe}
            data-testid="button-proceed"
          >
            {t.customInput.continue}
          </Button>
        </div>
      </div>
    );
  }

  // blocked
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col justify-center gap-6">
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-3">
            {t.customInput.unsafeHeading}
          </p>
          <h1 className="font-serif text-3xl text-foreground leading-tight mb-3">
            {blocked?.message}
          </h1>
        </div>

        {mappedScenario && (
          <div className="bg-card text-card-foreground rounded-[24px] soft-shadow p-6 flex flex-col gap-2">
            <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
              {t.scenario.label}
            </span>
            <p className="font-serif text-xl text-card-foreground leading-snug">
              {mappedScenario.title}
            </p>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-3">
              {mappedScenario.setup}
            </p>
          </div>
        )}
      </div>

      <div className="pt-4 flex flex-col gap-3">
        <Button
          variant="primary"
          fullWidth
          onClick={proceedMapped}
          data-testid="button-use-mapped"
        >
          {t.customInput.continue}
        </Button>
        <button
          onClick={() => setLocation("/scenario")}
          className="font-sans text-sm text-foreground/40 hover:text-foreground/60 transition-colors text-center py-1"
          data-testid="button-back"
        >
          {t.nav.back}
        </button>
      </div>
    </div>
  );
}
