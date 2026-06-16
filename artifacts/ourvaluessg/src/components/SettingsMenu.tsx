import { useState } from "react";
import { useLocation } from "wouter";
import { useFacilitator } from "../context/FacilitatorContext";

export function SettingsMenu() {
  const { isFacilitator, toggleFacilitator } = useFacilitator();
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();

  function goInsights() {
    setOpen(false);
    setLocation("/insights");
  }

  return (
    <>
      {/* Gear icon */}
      <button
        onClick={() => setOpen(true)}
        data-testid="button-settings"
        aria-label="Settings"
        className="w-7 h-7 flex items-center justify-center text-foreground/25 hover:text-foreground/50 transition-colors"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
          <path
            fillRule="evenodd"
            d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Sheet overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/30" />

          <div
            className="relative bg-card rounded-t-[28px] px-6 pt-6 pb-10 max-w-[390px] mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
            data-testid="settings-panel"
          >
            <div className="w-10 h-1 rounded-full bg-foreground/15 mx-auto mb-6" />

            <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-6">
              Settings
            </p>

            {/* Facilitator mode row */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-sm font-semibold text-card-foreground">
                  Facilitator mode
                </span>
                <span className="font-sans text-xs text-muted-foreground leading-snug">
                  Shows a step guide and safety pause for social workers or teachers.
                </span>
              </div>

              <button
                role="switch"
                aria-checked={isFacilitator}
                data-testid="facilitator-toggle"
                onClick={toggleFacilitator}
                className={[
                  "relative shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none",
                  isFacilitator ? "bg-primary" : "bg-foreground/15",
                ].join(" ")}
              >
                <span
                  className={[
                    "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200",
                    isFacilitator ? "translate-x-[22px]" : "translate-x-[2px]",
                  ].join(" ")}
                />
              </button>
            </div>

            {isFacilitator && (
              <p className="font-sans text-[11px] text-primary/70 mt-4 leading-relaxed">
                A quiet run-sheet and Safety Pause button will appear at the bottom of every screen.
              </p>
            )}

            {/* Divider */}
            <div className="h-[1px] bg-card-foreground/8 my-6" />

            {/* Insights link */}
            <button
              onClick={goInsights}
              data-testid="button-insights"
              className="w-full flex items-center justify-between py-1 group"
            >
              <div className="flex flex-col gap-0.5 text-left">
                <span className="font-sans text-sm font-semibold text-card-foreground">
                  Aggregate insights
                </span>
                <span className="font-sans text-xs text-muted-foreground leading-snug">
                  Anonymised session signals for institutions.
                </span>
              </div>
              <span className="font-sans text-sm text-muted-foreground group-hover:text-card-foreground transition-colors ml-4">
                →
              </span>
            </button>

            <button
              onClick={() => setOpen(false)}
              className="mt-6 w-full font-sans text-sm text-muted-foreground hover:text-card-foreground transition-colors py-2"
              data-testid="button-close-settings"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
