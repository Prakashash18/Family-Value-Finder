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
      <div className="border-l-2 border-primary/60 bg-primary/5 rounded-r-[12px] px-4 py-3 mb-8">
        <p className="font-sans text-[11px] text-foreground/50 leading-relaxed">
          Behavioural signals only — no messages or answers are ever stored or shown.
        </p>
      </div>

      {/* Header */}
      <p className="font-sans text-xs uppercase tracking-widest text-foreground/30 mb-2">
        Insights
      </p>
      <h1 className="font-serif text-3xl text-foreground leading-tight mb-8">
        Aggregate signals.
      </h1>

      {!hasData ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center py-12">
          <p className="font-serif text-xl text-foreground/40 leading-snug max-w-[260px]">
            No sessions recorded yet.
          </p>
          <p className="font-sans text-sm text-foreground/30 leading-relaxed max-w-[240px]">
            Run family sessions to start seeing aggregate signals here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">

          {/* Misalignment rate — big stat */}
          <div
            data-testid="stat-misalignment"
            className="bg-card text-card-foreground rounded-[24px] soft-shadow overflow-hidden"
          >
            <div className="h-[3px] w-full bg-primary" />
            <div className="px-7 py-6 flex flex-col gap-1">
              <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-3">
                First-session misalignment rate
              </p>
              <p className="font-serif text-7xl text-primary leading-none">
                {data.misalignmentRate}
                <span className="text-4xl">%</span>
              </p>
              <p className="font-sans text-sm text-muted-foreground mt-2 leading-relaxed">
                of family sessions where parent and child reacted differently
              </p>
            </div>
          </div>

          {/* Two smaller stats side by side */}
          <div className="grid grid-cols-2 gap-4">

            {/* Most common gap */}
            <div
              data-testid="stat-most-common-gap"
              className="bg-card text-card-foreground rounded-[24px] soft-shadow px-5 py-5 flex flex-col gap-2"
            >
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground">
                Most common gap
              </p>
              <p className="font-serif text-lg text-card-foreground leading-snug">
                {scenarioLabel(data.mostCommonGapId)}
              </p>
              {data.mostCommonGapId && (
                <p className="font-sans text-xs text-muted-foreground leading-snug">
                  most mismatches in family sessions
                </p>
              )}
            </div>

            {/* Rules agreed */}
            <div
              data-testid="stat-rules-agreed"
              className="bg-card text-card-foreground rounded-[24px] soft-shadow px-5 py-5 flex flex-col gap-2"
            >
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground">
                Rules agreed
              </p>
              <p className="font-serif text-6xl text-card-foreground leading-none">
                {data.rulesAgreedCount}
              </p>
              <p className="font-sans text-xs text-muted-foreground leading-snug">
                families saved a shared rule
              </p>
            </div>
          </div>

          {/* Session count footnote */}
          <p className="font-sans text-xs text-foreground/25 text-center mt-2">
            Based on {data.totalFamilySessions} family session
            {data.totalFamilySessions !== 1 ? "s" : ""}
            {data.misalignedCount > 0
              ? ` · ${data.misalignedCount} with a mismatch`
              : ""}
          </p>
        </div>
      )}

      <div className="mt-auto pt-8">
        <button
          onClick={() => setLocation("/")}
          className="font-sans text-sm text-foreground/30 hover:text-foreground/60 transition-colors"
          data-testid="button-back"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
