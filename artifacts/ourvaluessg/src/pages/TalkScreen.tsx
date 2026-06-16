import { useLocation } from "wouter";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

export function TalkScreen() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 flex flex-col py-8">
      <h1 className="font-serif text-3xl mb-8">Let's talk about it</h1>
      
      <Card className="mb-8">
        <p className="font-sans text-lg leading-relaxed">
          Guided questions help you and your child discuss the gap without it becoming a lecture.
        </p>
      </Card>

      <div className="mt-auto">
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
