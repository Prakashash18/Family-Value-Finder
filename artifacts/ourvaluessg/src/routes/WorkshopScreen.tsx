import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useSettings, useLang, useT } from "../context/SettingsContext";
import { Button } from "../components/Button";
import {
  ICEBREAKER,
  BREAKOUT_SCRIPT,
  BREAKOUT_WATCHFOR,
  EXCHANGE_PROMPTS,
} from "../data/workshop";
import type { ScriptLine } from "../data/workshop";

// ── helpers ──────────────────────────────────────────────────────────────────

function tx(line: ScriptLine, lang: string) {
  return lang === "zh" ? line.zh : line.en;
}

function ScriptItem({ line, lang }: { line: ScriptLine; lang: string }) {
  return (
    <li className="flex gap-3">
      <span className="font-sans text-[10px] text-foreground/20 mt-[3px] shrink-0">·</span>
      <p className="font-sans text-[11px] text-foreground/50 leading-relaxed">{tx(line, lang)}</p>
    </li>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-[9px] uppercase tracking-widest text-foreground/25 mb-3">
      {children}
    </p>
  );
}

// ── Stage 0: Icebreaker ──────────────────────────────────────────────────────

function IcebreakerStage({ lang, onNext }: { lang: string; onNext: () => void }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="flex flex-col gap-7 flex-1">
      <div>
        <SectionLabel>{lang === "zh" ? "破冰活动" : "Break the ice"}</SectionLabel>
        <p className="font-serif text-2xl text-foreground leading-snug">
          {tx(ICEBREAKER.question, lang)}
        </p>
      </div>

      {/* Show-of-hands instruction */}
      <div className="bg-foreground/4 rounded-[18px] px-5 py-4 flex flex-col gap-1">
        <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/25 mb-2">
          {lang === "zh" ? "请全场举手" : "Ask the room"}
        </p>
        <p className="font-sans text-xs text-foreground/40 leading-relaxed mb-3">
          {tx(ICEBREAKER.instruction, lang)}
        </p>
        <div className="flex flex-col gap-2">
          {([ICEBREAKER.optionA, ICEBREAKER.optionB] as const).map((opt, i) => (
            <div
              key={i}
              className="bg-foreground/5 rounded-[12px] px-4 py-3 font-sans text-sm text-foreground/60"
            >
              {tx(opt, lang)}
            </div>
          ))}
        </div>
      </div>

      {/* Reveal */}
      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
          className="font-sans text-sm text-foreground/35 hover:text-foreground/60 transition-colors text-center py-2 border border-foreground/12 rounded-full"
          data-testid="button-icebreaker-reveal"
        >
          {tx(ICEBREAKER.revealCta, lang)}
        </button>
      ) : (
        <div className="flex flex-col gap-4" style={{ animation: "fadeSlideIn 0.28s ease both" }}>
          <div className="bg-card text-card-foreground rounded-[18px] px-5 py-5 flex flex-col gap-3 soft-shadow">
            <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/30">
              {lang === "zh" ? "答案" : "The answer"}
            </p>
            <p className="font-sans text-sm text-card-foreground/80 leading-relaxed">
              {tx(ICEBREAKER.reveal, lang)}
            </p>
          </div>
          <p className="font-sans text-[11px] text-foreground/35 leading-relaxed italic px-1">
            {tx(ICEBREAKER.note, lang)}
          </p>
        </div>
      )}

      <div className="mt-auto pt-6">
        <Button variant="primary" fullWidth onClick={onNext} data-testid="button-stage-next-0">
          {lang === "zh" ? "开始家庭分组 →" : "Start family breakout →"}
        </Button>
      </div>
    </div>
  );
}

// ── Stage 1: Family breakout ──────────────────────────────────────────────────

function BreakoutStage({
  lang,
  onNext,
  startPause,
}: {
  lang: string;
  onNext: () => void;
  startPause: () => void;
}) {
  return (
    <div className="flex flex-col gap-7 flex-1">
      <div>
        <SectionLabel>{lang === "zh" ? "家庭分组" : "Family breakout"}</SectionLabel>
        <p className="font-serif text-2xl text-foreground leading-snug">
          {lang === "zh"
            ? "每个家庭现在独立完成情景。"
            : "Each family runs the scenario on their own device."}
        </p>
        <p className="font-sans text-xs text-foreground/40 leading-relaxed mt-2">
          {lang === "zh"
            ? "情景 → 揭示 → 翻译器 → 家规 约需 10–15 分钟。"
            : "Scenario → reveal → translator → rule — about 10–15 min."}
        </p>
      </div>

      {/* Safety pause — most prominent element on this stage */}
      <button
        onClick={startPause}
        data-testid="button-safety-pause-workshop"
        className={[
          "w-full flex items-center justify-center gap-2 rounded-[16px] py-4",
          "border-2 border-amber-400/40 text-amber-400/90 bg-amber-400/5",
          "font-sans text-sm font-semibold",
          "hover:bg-amber-400/10 active:scale-[0.98] transition-all",
        ].join(" ")}
      >
        <span className="text-base">⏸</span>
        {lang === "zh" ? "安全暂停——全场暂停" : "Safety pause — pause the whole room"}
      </button>

      {/* Facilitator run-sheet */}
      <div>
        <SectionLabel>{lang === "zh" ? "引导步骤" : "Guide families through"}</SectionLabel>
        <ul className="flex flex-col gap-3">
          {BREAKOUT_SCRIPT.map((line, i) => (
            <ScriptItem key={i} line={line} lang={lang} />
          ))}
        </ul>
      </div>

      {/* Watch-for notes */}
      <div>
        <SectionLabel>{lang === "zh" ? "注意事项" : "Watch for"}</SectionLabel>
        <ul className="flex flex-col gap-3">
          {BREAKOUT_WATCHFOR.map((line, i) => (
            <ScriptItem key={i} line={line} lang={lang} />
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6">
        <Button variant="primary" fullWidth onClick={onNext} data-testid="button-stage-next-1">
          {lang === "zh" ? "家庭已完成，继续 →" : "Families are done — bring them back →"}
        </Button>
      </div>
    </div>
  );
}

// ── Stage 2: Cross-family exchange ───────────────────────────────────────────

function ExchangeStage({ lang, onDone }: { lang: string; onDone: () => void }) {
  return (
    <div className="flex flex-col gap-7 flex-1">
      <div>
        <SectionLabel>{lang === "zh" ? "跨家庭交流" : "Cross-family exchange"}</SectionLabel>
        <p className="font-serif text-2xl text-foreground leading-snug">
          {lang === "zh"
            ? "邀请2至3个家庭分享各自的家规。"
            : "Invite 2–3 families to share the rules they wrote."}
        </p>
      </div>

      {/* Prompts */}
      <div>
        <SectionLabel>{lang === "zh" ? "引导提问" : "Discussion prompts"}</SectionLabel>
        <div className="flex flex-col gap-3">
          {EXCHANGE_PROMPTS.map((prompt, i) => (
            <div
              key={i}
              className="bg-foreground/4 rounded-[14px] px-4 py-3"
            >
              <p className="font-sans text-[11px] text-foreground/55 leading-relaxed">
                {tx(prompt, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto pt-6">
        <Button
          variant="primary"
          fullWidth
          onClick={onDone}
          data-testid="button-end-workshop"
        >
          {lang === "zh" ? "结束工作坊" : "End workshop"}
        </Button>
      </div>
    </div>
  );
}

// ── Main WorkshopScreen ───────────────────────────────────────────────────────

const TOTAL_STAGES = 3;
const STAGE_LABELS = {
  en: ["Break the ice", "Family breakout", "Cross-family exchange"],
  zh: ["破冰活动", "家庭分组", "跨家庭交流"],
};

export function WorkshopScreen() {
  const [, setLocation] = useLocation();
  const { lang } = useLang();
  const t = useT();
  const {
    isWorkshop,
    workshopStage,
    enterWorkshop,
    exitWorkshop,
    setWorkshopStage,
    startPause,
  } = useSettings();

  // Enter workshop mode on mount (idempotent)
  useEffect(() => {
    enterWorkshop();
  }, []);

  function handleExit() {
    exitWorkshop();
    setLocation("/");
  }

  const stageLabels = lang === "zh" ? STAGE_LABELS.zh : STAGE_LABELS.en;

  return (
    <div className="flex-1 flex flex-col overflow-y-auto pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="font-sans text-[9px] uppercase tracking-widest text-foreground/20">
            FAC
          </span>
          <span className="font-sans text-[10px] text-foreground/35">
            {t.workshop.label}
          </span>
        </div>
        <button
          onClick={handleExit}
          className="font-sans text-[10px] text-foreground/25 hover:text-foreground/45 transition-colors"
          data-testid="button-exit-workshop"
        >
          {t.workshop.endWorkshop}
        </button>
      </div>

      {/* Stage progress */}
      <div className="flex gap-1.5 mb-2">
        {Array.from({ length: TOTAL_STAGES }, (_, i) => (
          <div
            key={i}
            className={[
              "h-[2px] flex-1 rounded-full transition-all duration-400",
              i < workshopStage
                ? "bg-foreground/20"
                : i === workshopStage
                ? "bg-foreground/40"
                : "bg-foreground/8",
            ].join(" ")}
          />
        ))}
      </div>
      <p className="font-sans text-[9px] text-foreground/25 mb-8">
        {stageLabels[workshopStage]} · {t.workshop.stage(workshopStage + 1, TOTAL_STAGES)}
      </p>

      {/* Stage content */}
      {workshopStage === 0 && (
        <IcebreakerStage lang={lang} onNext={() => setWorkshopStage(1)} />
      )}
      {workshopStage === 1 && (
        <BreakoutStage
          lang={lang}
          onNext={() => setWorkshopStage(2)}
          startPause={startPause}
        />
      )}
      {workshopStage === 2 && (
        <ExchangeStage lang={lang} onDone={handleExit} />
      )}
    </div>
  );
}
