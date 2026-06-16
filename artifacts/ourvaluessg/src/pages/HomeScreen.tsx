import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useSession } from "../context/SessionContext";
import { useT } from "../context/LangContext";
import { Wordmark } from "../components/Wordmark";
import { Button } from "../components/Button";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { getSavedRules, formatRuleDate } from "../lib/savedRules";
import type { SavedRule } from "../lib/savedRules";

export function HomeScreen() {
  const [, setLocation] = useLocation();
  const { setMode } = useSession();
  const t = useT();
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
    <div className="flex-1 flex flex-col pb-6">
      <div className="flex-1 flex flex-col justify-center gap-10">
        {/* Wordmark + tagline */}
        <div className="text-center space-y-5">
          <Wordmark />
          <p className="font-serif italic text-lg text-foreground/50 px-4 leading-relaxed">
            {t.home.tagline}
          </p>
        </div>

        {/* Hero image placeholder */}
        <ImagePlaceholder
          label="Family at home, looking at a phone together"
          height={176}
          className="rounded-[20px] soft-shadow"
        />

        {/* CTAs */}
        <div className="space-y-3 px-1">
          <Button variant="primary" fullWidth onClick={handleStartFamily} data-testid="button-start-family">
            {t.home.startFamily}
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={handleStartSolo}
            data-testid="button-try-solo"
            className="!border-foreground/20 !text-foreground"
          >
            {t.home.trySolo}
          </Button>
        </div>
      </div>

      {/* Saved rules */}
      {rules.length > 0 && (
        <div className="mt-10 flex flex-col gap-4">
          <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/30">
            {t.home.familyRules}
          </p>
          <div className="flex flex-col gap-3">
            {rules.map((rule) => (
              <div
                key={rule.id}
                data-testid="saved-rule-item"
                className="bg-card text-card-foreground rounded-[20px] soft-shadow px-5 py-4 flex flex-col gap-1"
              >
                <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground">
                  {rule.scenarioTitle} · {formatRuleDate(rule.date)}
                </span>
                <p className="font-serif text-base text-card-foreground leading-snug mt-0.5">
                  {t.home.ourFamilyWill} {rule.ruleText}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
