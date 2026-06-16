import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { Button } from "../components/Button";

export function RevealScreen() {
  const [, setLocation] = useLocation();
  const { state } = useSession();

  const scenario = scenarios.find((s) => s.id === state.scenarioId);
  const parentChoice = scenario?.choices.find((c) => c.id === state.parentChoiceId);
  const childChoice = scenario?.choices.find((c) => c.id === state.childChoiceId);

  if (!scenario || !parentChoice || !childChoice) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
        <p className="font-sans text-foreground/50">
          No answers recorded yet.
        </p>
        <Button
          variant="secondary"
          onClick={() => setLocation("/scenario")}
          data-testid="button-back"
        >
          Start over
        </Button>
      </div>
    );
  }

  const matched = parentChoice.id === childChoice.id;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto flex flex-col gap-6 pb-4">

        {matched ? (
          <>
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-primary mb-3">
                Aligned
              </p>
              <h1 className="font-serif text-4xl text-foreground leading-tight">
                You're aligned here.
              </h1>
            </div>

            <div className="bg-card text-card-foreground rounded-[24px] soft-shadow p-6 flex flex-col gap-3">
              <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                You both said
              </span>
              <p className="font-sans text-base leading-relaxed text-card-foreground">
                {parentChoice.text}
              </p>
            </div>

            <p className="font-sans text-base text-foreground/60 leading-relaxed">
              Now make it official as a family rule.
            </p>
          </>
        ) : (
          <>
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-primary mb-3">
                Different reactions
              </p>
              <h1 className="font-serif text-4xl text-foreground leading-tight">
                You'd react differently.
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
                    Parent would…
                  </span>
                  <p className="font-sans text-base leading-relaxed text-card-foreground">
                    {parentChoice.text}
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
                    Child would…
                  </span>
                  <p className="font-sans text-base leading-relaxed text-card-foreground">
                    {childChoice.text}
                  </p>
                </div>
              </div>
            </div>

            <p className="font-sans text-base text-foreground/60 leading-relaxed">
              That's not a problem — it's the conversation you've never had.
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
          Talk it through
        </Button>
      </div>
    </div>
  );
}
