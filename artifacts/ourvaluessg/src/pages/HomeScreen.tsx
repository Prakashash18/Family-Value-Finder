import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useSession } from "../context/SessionContext";
import { Wordmark } from "../components/Wordmark";
import { Button } from "../components/Button";
import { getSavedRules, formatRuleDate } from "../lib/savedRules";
import type { SavedRule } from "../lib/savedRules";

export function HomeScreen() {
  const [, setLocation] = useLocation();
  const { setMode } = useSession();
  const [rules, setRules] = useState<SavedRule[]>([]);

  useEffect(() => {
    setRules(getSavedRules());
  }, []);

  const handleStartFamily = () => {
    setMode("family");
    setLocation("/scenario");
  };

  const handleStartSolo = () => {
    setMode("solo");
    setLocation("/scenario");
  };

  return (
    <div className="flex-1 flex flex-col pb-8">
      <div className="flex-1 flex flex-col justify-center gap-16">
        <div className="text-center space-y-6">
          <Wordmark />
          <p className="font-serif italic text-xl text-muted-foreground px-4">
            "See where your family would actually disagree — before it counts."
          </p>
        </div>

        <div className="space-y-4 px-2">
          <Button
            variant="primary"
            fullWidth
            onClick={handleStartFamily}
            data-testid="button-start-family"
          >
            Start as a family
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={handleStartSolo}
            data-testid="button-try-solo"
            className="!border-foreground/20 !text-foreground"
          >
            Try it solo
          </Button>
        </div>
      </div>

      {rules.length > 0 && (
        <div className="mt-12 flex flex-col gap-4">
          <p className="font-sans text-xs uppercase tracking-widest text-foreground/40">
            Our family rules
          </p>
          <div className="flex flex-col gap-3">
            {rules.map((rule) => (
              <div
                key={rule.id}
                data-testid="saved-rule-item"
                className="bg-card text-card-foreground rounded-[18px] soft-shadow px-5 py-4 flex flex-col gap-1"
              >
                <span className="font-sans text-xs text-muted-foreground">
                  {rule.scenarioTitle} · {formatRuleDate(rule.date)}
                </span>
                <p className="font-serif text-base text-card-foreground leading-snug">
                  Our family will {rule.ruleText}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
