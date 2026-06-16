import { useLocation } from "wouter";
import { Button } from "../components/Button";

export function PassPhoneScreen() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
        <div className="w-16 h-[1px] bg-primary/40" />

        <h1 className="font-serif text-4xl text-foreground leading-tight">
          Now hand the phone to your child.
        </h1>

        <p className="font-sans text-base text-foreground/60 leading-relaxed max-w-[280px]">
          Don't show your answer. They'll face the same situation fresh — that's the whole point.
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
          Ready — child has the phone
        </Button>
      </div>
    </div>
  );
}
