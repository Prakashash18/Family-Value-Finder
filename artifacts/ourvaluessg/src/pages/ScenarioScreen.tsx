import { useLocation } from "wouter";
import { scenarios } from "../data/scenarios";
import { useSession } from "../context/SessionContext";
import { useT, useLang } from "../context/LangContext";

export function ScenarioScreen() {
  const [, setLocation] = useLocation();
  const { setScenario } = useSession();
  const t = useT();
  const { lang } = useLang();

  function pick(id: string) {
    setScenario(id);
    setLocation("/play/parent");
  }

  return (
    <div className="flex-1 flex flex-col py-2">
      <p className="font-sans text-xs uppercase tracking-widest text-foreground/40 mb-2">
        {t.scenario.label}
      </p>
      <h1 className="font-serif text-3xl text-foreground mb-8 leading-tight">
        {t.scenario.heading}
      </h1>

      <div className="flex flex-col gap-4 flex-1">
        {scenarios.map((scenario, i) => (
          <button
            key={scenario.id}
            data-testid={`scenario-card-${scenario.id}`}
            onClick={() => pick(scenario.id)}
            className="w-full text-left bg-card text-card-foreground rounded-[24px] soft-shadow p-6 flex flex-col gap-2 active:scale-[0.98] transition-transform"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
              {t.scenario.scenarioN(i + 1)}
            </span>
            <span className="font-serif text-xl text-card-foreground leading-snug">
              {lang === "zh" ? scenario.titleZh : scenario.title}
            </span>
            <span className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {lang === "zh" ? scenario.setupZh : scenario.setup}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8">
        <button
          data-testid="button-back"
          onClick={() => setLocation("/")}
          className="font-sans text-sm text-foreground/40 hover:text-foreground/60 transition-colors"
        >
          {t.nav.back}
        </button>
      </div>
    </div>
  );
}
