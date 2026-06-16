import { useLocation } from "wouter";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

export function RevealScreen() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 flex flex-col py-8">
      <h1 className="font-serif text-3xl mb-8">Here's where you differ</h1>

      <Card className="mb-8">
        <p className="font-sans text-lg leading-relaxed">
          After both of you respond, you'll see exactly which choices diverged — and which already match.
        </p>
      </Card>

      <div className="mt-auto flex flex-col gap-4">
        <Button
          variant="primary"
          fullWidth
          onClick={() => setLocation("/talk")}
          data-testid="button-continue"
        >
          Continue
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => setLocation("/scenario")}
          data-testid="button-back"
          className="!border-foreground/20 !text-foreground"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
