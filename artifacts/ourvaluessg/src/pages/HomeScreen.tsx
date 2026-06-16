import { useLocation } from "wouter";
import { useSession } from "../context/SessionContext";
import { Wordmark } from "../components/Wordmark";
import { Button } from "../components/Button";

export function HomeScreen() {
  const [, setLocation] = useLocation();
  const { setMode } = useSession();

  const handleStartFamily = () => {
    setMode("family");
    setLocation("/scenario");
  };

  const handleStartSolo = () => {
    setMode("solo");
    setLocation("/scenario");
  };

  return (
    <div className="flex-1 flex flex-col justify-center pb-12">
      <div className="text-center mb-16 space-y-6">
        <Wordmark />
        <p className="font-serif italic text-xl text-muted-foreground px-4">
          "See where your family would actually disagree — before it counts."
        </p>
      </div>

      <div className="space-y-4 px-2">
        <Button 
          variant="primary" 
          fullWidth 
          onClick={handleStartFamily}
          data-testid="button-start-family"
        >
          Start as a family
        </Button>
        <Button 
          variant="secondary" 
          fullWidth 
          onClick={handleStartSolo}
          data-testid="button-try-solo"
          className="!border-foreground/20 !text-foreground"
        >
          Try it solo
        </Button>
      </div>
    </div>
  );
}
