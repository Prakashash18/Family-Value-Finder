import { useState } from "react";
import { useLocation } from "wouter";
import { useSettings } from "../context/SettingsContext";
import { getStep } from "../lib/facilitatorScript";

export function FacilitatorOverlay() {
  const { isFacilitator, isWorkshop, isPaused, startPause, endPause } = useSettings();
  const [location] = useLocation();
  const [expanded, setExpanded] = useState(false);

  // Workshop mode: WorkshopScreen manages the facilitator UI itself.
  // Only show the safety pause overlay here (shared app-wide).
  if (!isFacilitator) return null;

  const step = getStep(location);

  return (
    <>
      {/* Safety pause full-screen overlay — always available when facilitator is active */}
      {isPaused && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 px-8">
          <div className="flex flex-col items-center gap-8 text-center max-w-[300px]">
            <div className="w-12 h-[1px] bg-foreground/20" />
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-foreground/30 mb-4">
                A moment to pause
              </p>
              <h1 className="font-serif text-3xl text-foreground leading-snug mb-4">
                Let's take a breath.
              </h1>
              <p className="font-serif text-xl text-foreground/60 italic leading-relaxed">
                "Nothing here is a test."
              </p>
            </div>
            <div className="w-12 h-[1px] bg-foreground/20" />
            <button
              onClick={endPause}
              className="font-sans text-sm text-foreground/40 hover:text-foreground/70 transition-colors py-2 px-6 rounded-full border border-foreground/15 hover:border-foreground/30"
              data-testid="button-resume"
            >
              Resume session
            </button>
          </div>
        </div>
      )}

      {/* Script bar — hidden during workshop mode (WorkshopScreen is the facilitator UI) */}
      {!isWorkshop && (
        <div
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-40"
          style={{ pointerEvents: "auto" }}
        >
          {/* Expanded script sheet */}
          {expanded && (
            <div className="bg-background border-t border-foreground/10 px-5 pt-4 pb-2">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/30">
                    {step.hint}
                  </p>
                  <p className="font-sans text-xs font-semibold text-foreground/60">
                    {step.name}
                  </p>
                </div>
                <button
                  onClick={startPause}
                  className="font-sans text-[11px] font-semibold text-amber-400/90 border border-amber-400/40 rounded-full px-3 py-1 hover:bg-amber-400/10 transition-colors"
                  data-testid="button-safety-pause-expanded"
                >
                  ⏸ Safety pause
                </button>
              </div>
              <ul className="flex flex-col gap-2 pb-3">
                {step.script.map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-sans text-[10px] text-foreground/25 mt-[3px] shrink-0">
                      ·
                    </span>
                    <p className="font-sans text-[11px] text-foreground/50 leading-relaxed">
                      {line}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Collapsed bar */}
          <div className="bg-background/95 border-t border-foreground/10 backdrop-blur-sm flex items-center justify-between px-5 h-10">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="flex items-center gap-2 flex-1 min-w-0"
              data-testid="facilitator-bar-toggle"
            >
              <span className="font-sans text-[9px] uppercase tracking-widest text-foreground/25 shrink-0">
                FAC
              </span>
              <span className="font-sans text-[10px] text-foreground/40 truncate">
                {step.name}
              </span>
              <span className="font-sans text-[9px] text-foreground/25 shrink-0">
                {expanded ? "▼" : "▲"}
              </span>
            </button>
            <button
              onClick={startPause}
              className="font-sans text-[10px] font-semibold text-amber-400/80 shrink-0 ml-4 hover:text-amber-400 transition-colors"
              data-testid="button-safety-pause"
            >
              ⏸ Pause
            </button>
          </div>
        </div>
      )}
    </>
  );
}
