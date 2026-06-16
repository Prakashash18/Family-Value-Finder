import { useMemo } from "react";
import { useLocation } from "wouter";
import { computeInsights } from "../lib/sessionHistory";
import { scenarios } from "../data/scenarios";

function scenarioLabel(id: string | null): string {
  if (!id) return "—";
  if (id === "custom") return "User-submitted scenario";
  return scenarios.find((s) => s.id === id)?.title ?? id;
}

export function InsightsScreen() {
  const [, setLocation] = useLocation();
  const data = useMemo(() => computeInsights(), []);
  const hasData = data.totalFamilySessions > 0;

  return (
    <div className="flex-1 flex flex-col overflow-y-auto pb-8">

      {/* Privacy banner */}
      <div className="border-l-2 border-primary/50 bg-primary/6 rounded-r-[12px] px-4 py-3 mb-8">
        <p className="font-sans text-[11px] text-foreground/45 leading-relaxed">
          Behavioural signals only — no messages or answers are ever stored or shown.
        </p>
      </div>

      {/* Header */}
      <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/25 mb-2">
        Insights
      </p>
      <h1 className="font-serif text-3xl text-foreground leading-tight mb-8">
        Aggregate <span className="text-primary">signals.</span>
      </h1>

      {!hasData ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center py-12">
          <p className="font-serif text-xl text-foreground/35 leading-snug max-w-[260px]">
            No sessions recorded yet.
          </p>
          <p className="font-sans text-sm text-foreground/25 leading-relaxed max-w-[240px]">
            Run family sessions to start seeing aggregate signals here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">

          {/* Misalignment rate */}
          <div data-testid="stat-misalignment" className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden">
            <div className="h-[3px] w-full bg-primary" />
            <div className="px-7 py-7 flex flex-col gap-1">
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                First-session misalignment rate
              </p>
              <div className="flex items-end gap-1">
                <p className="font-serif text-8xl text-primary leading-none">
                  {data.misalignmentRate}
                </p>
                <p className="font-serif text-3xl text-primary/60 leading-none pb-3">%</p>
              </div>
              <p className="font-sans text-sm text-muted-foreground mt-2 leading-relaxed">
                of family sessions where parent and child reacted differently
              </p>
            </div>
          </div>

          {/* Two smaller stats */}
          <div className="grid grid-cols-2 gap-4">
            <div data-testid="stat-most-common-gap" className="bg-card text-card-foreground rounded-[24px] soft-shadow px-5 py-6 flex flex-col gap-2">
              <p className="font-sans text-[9px] uppercase tracking-widest text-muted-foreground">
                Most common gap
              </p>
              <p className="font-serif text-base text-card-foreground leading-snug">
                {scenarioLabel(data.mostCommonGapId)}
              </p>
              <p className="font-sans text-[11px] text-muted-foreground leading-snug mt-auto pt-1">
                most mismatches
              </p>
            </div>

            <div data-testid="stat-rules-agreed" className="bg-card text-card-foreground rounded-[24px] soft-shadow px-5 py-6 flex flex-col gap-2">
              <p className="font-sans text-[9px] uppercase tracking-widest text-muted-foreground">
                Rules agreed
              </p>
              <p className="font-serif text-7xl text-card-foreground leading-none">
                {data.rulesAgreedCount}
              </p>
              <p className="font-sans text-[11px] text-muted-foreground leading-snug mt-auto pt-1">
                families saved a rule
              </p>
            </div>
          </div>

          <p className="font-sans text-[10px] text-foreground/20 text-center mt-1">
            Based on {data.totalFamilySessions} family session{data.totalFamilySessions !== 1 ? "s" : ""}
            {data.misalignedCount > 0 ? ` · ${data.misalignedCount} with a mismatch` : ""}
          </p>
        </div>
      )}

      <div className="mt-auto pt-8">
        <button
          onClick={() => setLocation("/")}
          className="font-sans text-sm text-foreground/30 hover:text-foreground/55 transition-colors py-3 -mx-2 px-2"
          data-testid="button-back"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
