import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Mode = "family" | "solo" | null;

interface SessionState {
  mode: Mode;
  scenarioId: string | null;
  parentChoiceId: string | null;
  childChoiceId: string | null;
}

interface SessionContextType {
  state: SessionState;
  setMode: (mode: Mode) => void;
  setScenario: (id: string) => void;
  setParentChoice: (id: string) => void;
  setChildChoice: (id: string) => void;
  resetSession: () => void;
}

const STORAGE_KEY = "ourvaluessg_session";

const defaultState: SessionState = {
  mode: null,
  scenarioId: null,
  parentChoiceId: null,
  childChoiceId: null,
};

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultState, ...JSON.parse(stored) } : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setMode = (mode: Mode) =>
    setState((prev) => ({ ...prev, mode }));

  const setScenario = (scenarioId: string) =>
    setState((prev) => ({ ...prev, scenarioId, parentChoiceId: null, childChoiceId: null }));

  const setParentChoice = (parentChoiceId: string) =>
    setState((prev) => ({ ...prev, parentChoiceId }));

  const setChildChoice = (childChoiceId: string) =>
    setState((prev) => ({ ...prev, childChoiceId }));

  const resetSession = () => setState(defaultState);

  return (
    <SessionContext.Provider value={{ state, setMode, setScenario, setParentChoice, setChildChoice, resetSession }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}
