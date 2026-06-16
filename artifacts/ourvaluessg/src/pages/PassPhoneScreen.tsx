import { useLocation } from "wouter";
import { useT } from "../context/LangContext";
import { Button } from "../components/Button";

export function PassPhoneScreen() {
  const [, setLocation] = useLocation();
  const t = useT();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
        <div className="w-16 h-[1px] bg-primary/40" />

        <h1 className="font-serif text-4xl text-foreground leading-tight">
          {t.pass.heading}
        </h1>

        <p className="font-sans text-base text-foreground/60 leading-relaxed max-w-[280px]">
          {t.pass.subtext}
        </p>

        <div className="w-16 h-[1px] bg-primary/40" />
      </div>

      <div className="pt-4">
        <Button
          variant="primary"
          fullWidth
          onClick={() => setLocation("/play/child")}
          data-testid="button-ready"
        >
          {t.pass.cta}
        </Button>
      </div>
    </div>
  );
}
