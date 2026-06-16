import { useLocation } from "wouter";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

export function ScenarioScreen() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 flex flex-col py-8">
      <h1 className="font-serif text-3xl mb-8">A scenario will appear here</h1>

      <Card className="mb-8">
        <p className="font-sans text-lg leading-relaxed">
          Each round, you and your child will both react to the same online situation. Your answers are collected privately before the reveal.
        </p>
      </Card>

      <div className="mt-auto flex flex-col gap-4">
        <Button
          variant="primary"
          fullWidth
          onClick={() => setLocation("/reveal")}
          data-testid="button-continue"
        >
          Continue
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => setLocation("/")}
          data-testid="button-back"
          className="!border-foreground/20 !text-foreground"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
