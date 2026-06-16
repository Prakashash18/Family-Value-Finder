import { useLocation } from "wouter";
import { useT } from "../context/LangContext";
import { Button } from "../components/Button";

export function PassPhoneScreen() {
  const [, setLocation] = useLocation();
  const t = useT();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center gap-8 text-center">
        {/* Decorative divider */}
        <div className="flex items-center gap-4 w-full px-4">
          <div className="flex-1 h-[1px] bg-foreground/10" />
          <div className="w-2 h-2 rounded-full bg-primary/40" />
          <div className="flex-1 h-[1px] bg-foreground/10" />
        </div>

        <div className="flex flex-col gap-4 max-w-[300px]">
          <h1 className="font-serif text-4xl text-foreground leading-tight">
            Now hand the phone to your <span className="text-primary">child.</span>
          </h1>
          <p className="font-sans text-base text-foreground/50 leading-relaxed">
            {t.pass.subtext}
          </p>
        </div>

        <div className="flex items-center gap-4 w-full px-4">
          <div className="flex-1 h-[1px] bg-foreground/10" />
          <div className="w-2 h-2 rounded-full bg-primary/40" />
          <div className="flex-1 h-[1px] bg-foreground/10" />
        </div>
      </div>

      <div className="pt-4">
        <Button variant="primary" fullWidth onClick={() => setLocation("/play/child")} data-testid="button-ready">
          {t.pass.cta}
        </Button>
      </div>
    </div>
  );
}
