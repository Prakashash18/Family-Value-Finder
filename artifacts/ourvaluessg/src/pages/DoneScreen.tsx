import { useLocation } from "wouter";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

export function DoneScreen() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 flex flex-col py-8">
      <h1 className="font-serif text-3xl mb-8">Your shared rule is set</h1>

      <Card className="mb-8">
        <p className="font-sans text-lg leading-relaxed">
          You've made a real agreement together. Come back anytime to add another.
        </p>
      </Card>

      <div className="mt-auto flex flex-col gap-4">
        <Button
          variant="primary"
          fullWidth
          onClick={() => setLocation("/")}
          data-testid="button-start-over"
        >
          Start another round
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => setLocation("/rule")}
          data-testid="button-back"
          className="!border-foreground/20 !text-foreground"
        >
          Back
        </Button>
      </div>
    </div>
  );
}
