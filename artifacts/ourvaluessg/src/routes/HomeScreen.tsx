import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useSession } from "../context/SessionContext";
import { useT } from "../context/LangContext";
import { Button } from "../components/Button";
import { ImagePlaceholder } from "../components/ImagePlaceholder";
import { getSavedRules, formatRuleDate } from "../services/storage";
import type { SavedRule } from "../services/storage";
import heroFamily from "@assets/sg_familyAtHome_phone_1781607987380.png";
import heroBrand from "@assets/ourvaluessg_cybersafe_1781607987378.png";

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
      <div className="flex-1 flex flex-col justify-center gap-8">
        {/* Branded hero — replaces text wordmark */}
        <div className="-mx-6 overflow-hidden">
          <img
            src={heroBrand}
            alt="OurValuesSG — Are you cyber-safe? Test yourself."
            className="w-full object-cover"
            style={{ maxHeight: 160, objectPosition: "center" }}
            draggable={false}
          />
        </div>

        {/* Family photo */}
        <ImagePlaceholder
          label="Family at home, looking at a phone together"
          height={200}
          src={heroFamily}
          className="rounded-[20px] soft-shadow"
        />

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
          <div className="pt-1 flex justify-center">
            <button
              onClick={() => setLocation("/workshop")}
              data-testid="button-run-workshop"
              className="font-sans text-xs text-foreground/30 hover:text-foreground/50 transition-colors py-2 px-5 rounded-full border border-foreground/10 hover:border-foreground/20"
            >
              {t.home.runWorkshop}
            </button>
          </div>
        </div>
      </div>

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
