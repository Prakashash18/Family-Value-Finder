import { useLocation } from "wouter";
import { Button } from "../components/Button";

export default function NotFound() {
  const [, setLocation] = useLocation();
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
      <p className="font-sans text-[10px] uppercase tracking-widest text-foreground/25">
        404
      </p>
      <h1 className="font-serif text-3xl text-foreground leading-tight">
        Page not found.
      </h1>
      <Button variant="secondary" onClick={() => setLocation("/")} className="!border-foreground/20 !text-foreground">
        Back to home
      </Button>
    </div>
  );
}
