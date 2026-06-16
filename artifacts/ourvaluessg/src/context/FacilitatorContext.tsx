import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface FacilitatorContextType {
  isFacilitator: boolean;
  isPaused: boolean;
  toggleFacilitator: () => void;
  startPause: () => void;
  endPause: () => void;
}

const STORAGE_KEY = "ourvaluessg_facilitator";

const FacilitatorContext = createContext<FacilitatorContextType | undefined>(undefined);

export function FacilitatorProvider({ children }: { children: ReactNode }) {
  const [isFacilitator, setIsFacilitator] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(isFacilitator));
    if (!isFacilitator) setIsPaused(false);
  }, [isFacilitator]);

  const toggleFacilitator = () => setIsFacilitator((v) => !v);
  const startPause = () => setIsPaused(true);
  const endPause = () => setIsPaused(false);

  return (
    <FacilitatorContext.Provider
      value={{ isFacilitator, isPaused, toggleFacilitator, startPause, endPause }}
    >
      {children}
    </FacilitatorContext.Provider>
  );
}

export function useFacilitator() {
  const ctx = useContext(FacilitatorContext);
  if (!ctx) throw new Error("useFacilitator must be used within FacilitatorProvider");
  return ctx;
}
