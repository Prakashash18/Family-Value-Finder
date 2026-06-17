import { useState } from "react";
import { useLocation } from "wouter";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";
import { scenarios, genericChoices, CUSTOM_SCENARIO_ID } from "../data/scenarios";
import { translate } from "../services/translator";
import type { TranslationCard } from "../services/translator";
import { Button } from "../components/Button";

// ── Card heading & audience label ────────────────────────────────────────────

function cardMeta(card: TranslationCard, t: ReturnType<typeof useT>) {
  if (card.audience === "parent") {
    return { heading: t.talk.cardForParent, audience: t.talk.audienceParent, accentClass: "text-[#7B6B3A]" };
  }
  if (card.audience === "child") {
    return { heading: t.talk.cardForChild, audience: t.talk.audienceChild, accentClass: "text-[#4A6741]" };
  }
  return { heading: t.talk.cardNeutral, audience: t.talk.audienceBoth, accentClass: "text-primary" };
}

// ── Audience dot ─────────────────────────────────────────────────────────────

function AudiencePip({ audience }: { audience: "parent" | "child" | "both" }) {
  const colours = {
    parent: "bg-[#A8843A]",
    child: "bg-[#4A6741]",
    both: "bg-foreground/30",
  };
  return <span className={`inline-block w-2 h-2 rounded-full ${colours[audience]} mr-2`} />;
}

// ── Main screen ──────────────────────────────────────────────────────────────

export function TalkScreen() {
  const [, setLocation] = useLocation();
  const { state } = useSession();
  const t = useT();
  const { lang } = useLang();
  const [step, setStep] = useState(0);

  // Resolve scenario and both answers
  const scenario = scenarios.find((s) => s.id === state.scenarioId) ?? null;
  const isCustom = state.scenarioId === CUSTOM_SCENARIO_ID;

  const allChoices = scenario?.choices ?? genericChoices;
  const parentAnswer =
    allChoices.find((c) => c.id === state.parentChoiceId) ?? genericChoices[0];
  const childAnswer =
    allChoices.find((c) => c.id === state.childChoiceId) ?? genericChoices[0];

  // Build translation cards
  const effectiveScenario = scenario ?? {
    id: CUSTOM_SCENARIO_ID,
    title: "", titleZh: "",
    setup: state.customScenarioText ?? "", setupZh: "",
    imagePlaceholder: "",
    question: "", questionZh: "",
    choices: genericChoices,
  };

  const { forParent, forChild, neutral } = translate(effectiveScenario, parentAnswer, childAnswer);
  const cards: TranslationCard[] = [forParent, forChild, neutral];
  const card = cards[step];
  const meta = cardMeta(card, t);
  const isLast = step === cards.length - 1;

  const body = lang === "zh" ? card.bodyZh : card.body;

  // Progress pip colours: parent=honey, child=green, both=muted
  const pipColour = (i: number) => {
    const c = cards[i];
    if (i < step) return "bg-foreground/20";
    if (i === step) {
      if (c.audience === "parent") return "bg-[#A8843A]";
      if (c.audience === "child") return "bg-[#4A6741]";
      return "bg-primary";
    }
    return "bg-foreground/10";
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col justify-center gap-8">

        {/* Step pips */}
        <div>
          <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/30 mb-4">
            {t.talk.label}
          </p>
          <div className="flex gap-2 mb-8">
            {cards.map((_, i) => (
              <div
                key={i}
                className={[
                  "h-[3px] flex-1 rounded-full transition-all duration-400",
                  pipColour(i),
                ].join(" ")}
              />
            ))}
          </div>

          {/* Translation card */}
          <div
            key={step}
            className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden"
            style={{ animation: "fadeSlideIn 0.28s ease both" }}
          >
            {/* Colour bar */}
            <div
              className={[
                "h-[3px] w-full",
                card.audience === "parent"
                  ? "bg-[#A8843A]"
                  : card.audience === "child"
                  ? "bg-[#4A6741]"
                  : "bg-primary",
              ].join(" ")}
            />

            <div className="px-7 pt-6 pb-7 flex flex-col gap-4">
              {/* Audience label */}
              <span className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground flex items-center">
                <AudiencePip audience={card.audience} />
                {meta.audience}
              </span>

              {/* Card heading */}
              <p className={`font-serif text-xl leading-snug ${meta.accentClass}`}>
                {meta.heading}
              </p>

              {/* Body */}
              <p className="font-sans text-sm text-card-foreground/80 leading-relaxed">
                {body}
              </p>

              {/* Grown-up note — appears only on the forParent card when flagged */}
              {card.hasGrownUpNote && (
                <div className="mt-1 rounded-[14px] bg-foreground/5 border border-foreground/8 px-4 py-3 flex flex-col gap-1.5">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-foreground/35">
                    {t.talk.grownUpNote}
                  </span>
                  <p className="font-sans text-xs text-foreground/60 leading-relaxed">
                    {lang === "zh" ? t.talk.grownUpBody.replace("Your", "孩子的") : t.talk.grownUpBody}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Context reminder — whose answer this card interprets */}
        <p className="font-sans text-xs text-foreground/30 text-center leading-relaxed px-4">
          {card.audience === "parent" && (
            <>
              {lang === "zh"
                ? `孩子选择了：${childAnswer.textZh}`
                : `Child chose: ${childAnswer.text}`}
            </>
          )}
          {card.audience === "child" && (
            <>
              {lang === "zh"
                ? `家长选择了：${parentAnswer.textZh}`
                : `Parent chose: ${parentAnswer.text}`}
            </>
          )}
        </p>
      </div>

      {/* Actions */}
      <div className="pt-4 flex flex-col gap-3">
        {isLast ? (
          <Button
            variant="primary"
            fullWidth
            onClick={() => setLocation("/rule")}
            data-testid="button-agree-rule"
          >
            {t.talk.agree}
          </Button>
        ) : (
          <Button
            variant="primary"
            fullWidth
            onClick={() => setStep((s) => s + 1)}
            data-testid="button-next"
          >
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
