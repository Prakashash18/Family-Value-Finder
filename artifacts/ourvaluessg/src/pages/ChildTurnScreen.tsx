import { useState } from "react";
import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { Button } from "../components/Button";

export function ChildTurnScreen() {
  const [, setLocation] = useLocation();
  const { state, setChildChoice } = useSession();
  const [selected, setSelected] = useState<string | null>(null);

  const scenario = scenarios.find((s) => s.id === state.scenarioId);

  if (!scenario) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <p className="font-sans text-foreground/60">No scenario selected.</p>
        <Button variant="secondary" onClick={() => setLocation("/scenario")} data-testid="button-back">
          Go back
        </Button>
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
            className="inline-flex items-center px-3 py-1 rounded-full border border-foreground/30 text-foreground/70 font-sans text-xs font-semibold tracking-widest uppercase"
          >
            Child
          </span>
          <span className="font-sans text-xs text-foreground/40">
            Your turn
          </span>
        </div>

        <h2 className="font-serif text-2xl text-foreground leading-snug">
          {scenario.title}
        </h2>

        <div className="bg-card text-card-foreground rounded-[24px] soft-shadow p-6">
          <p className="font-sans text-base leading-relaxed text-card-foreground">
            {scenario.setup}
          </p>
        </div>

        <p className="font-serif text-lg text-foreground italic">
          {scenario.question}
        </p>

        <div className="flex flex-col gap-3">
          {scenario.choices.map((choice) => {
            const isSelected = selected === choice.id;
            return (
              <button
                key={choice.id}
                data-testid={`choice-${choice.id}`}
                onClick={() => setSelected(choice.id)}
                className={[
                  "w-full text-left rounded-[16px] px-5 py-4 font-sans text-sm leading-relaxed transition-all active:scale-[0.98]",
                  isSelected
                    ? "bg-card border-2 border-primary text-primary soft-shadow"
                    : "bg-card border-2 border-transparent text-card-foreground soft-shadow hover:border-card-foreground/20",
                ].join(" ")}
              >
                {choice.text}
              </button>
            );
          })}
        </div>

        <p className="font-sans text-xs text-foreground/40 text-center leading-relaxed">
          Your answer stays hidden until you both finish.
        </p>
      </div>

      <div className="pt-4">
        <Button
          variant="primary"
          fullWidth
          disabled={!selected}
          onClick={confirm}
          data-testid="button-lock-in"
        >
          Lock in my answer
        </Button>
      </div>
    </div>
  );
}
