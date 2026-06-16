import { useState } from "react";
import { useLocation } from "wouter";
import { useT } from "../context/LangContext";
import { Button } from "../components/Button";

export function TalkScreen() {
  const [, setLocation] = useLocation();
  const t = useT();
  const [step, setStep] = useState(0);

  const prompts = t.talk.prompts;
  const isLast = step === prompts.length - 1;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col justify-center gap-8">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/30 mb-4">
            {t.talk.label}
          </p>

          {/* Progress dots */}
          <div className="flex gap-2 mb-8">
            {prompts.map((_, i) => (
              <div
                key={i}
                className={[
                  "h-[3px] flex-1 rounded-full transition-all duration-400",
                  i < step
                    ? "bg-primary/40"
                    : i === step
                    ? "bg-primary"
                    : "bg-foreground/12",
                ].join(" ")}
              />
            ))}
          </div>

          {/* Prompt card */}
          <div
            key={step}
            className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden"
          >
            <div className="h-[3px] w-full bg-primary" />
            <div className="px-7 py-8">
              <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground block mb-5">
                {step + 1} / {prompts.length}
              </span>
              <p className="font-serif text-2xl text-card-foreground leading-snug">
                {prompts[step]}
              </p>
            </div>
          </div>
        </div>

        <p className="font-sans text-sm text-foreground/35 text-center leading-relaxed px-4">
          {t.talk.subtext}
        </p>
      </div>

      <div className="pt-4 flex flex-col gap-3">
        {isLast ? (
          <Button variant="primary" fullWidth onClick={() => setLocation("/rule")} data-testid="button-agree-rule">
            {t.talk.agree}
          </Button>
        ) : (
          <Button variant="primary" fullWidth onClick={() => setStep((s) => s + 1)} data-testid="button-next">
            {t.talk.next}
          </Button>
        )}

        <button
          data-testid="button-back"
          onClick={() => {
            if (step > 0) setStep((s) => s - 1);
            else setLocation("/reveal");
          }}
          className="font-sans text-sm text-foreground/35 hover:text-foreground/60 transition-colors text-center py-3"
        >
          {step > 0 ? t.nav.previous : t.nav.back}
        </button>
      </div>
    </div>
  );
}
