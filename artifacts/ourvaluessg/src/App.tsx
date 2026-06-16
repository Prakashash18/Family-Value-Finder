import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "./context/SessionContext";
import { LangProvider } from "./context/LangContext";
import { LangToggle } from "./components/LangToggle";

import { HomeScreen } from "./pages/HomeScreen";
import { ScenarioScreen } from "./pages/ScenarioScreen";
import { CustomCheckScreen } from "./pages/CustomCheckScreen";
import { ParentTurnScreen } from "./pages/ParentTurnScreen";
import { PassPhoneScreen } from "./pages/PassPhoneScreen";
import { ChildTurnScreen } from "./pages/ChildTurnScreen";
import { RevealScreen } from "./pages/RevealScreen";
import { SoloRevealScreen } from "./pages/SoloRevealScreen";
import { TalkScreen } from "./pages/TalkScreen";
import { RuleScreen } from "./pages/RuleScreen";
import { DoneScreen } from "./pages/DoneScreen";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="phone-container">
      <div className="flex justify-end mb-6">
        <LangToggle />
      </div>
      <Switch>
        <Route path="/" component={HomeScreen} />
        <Route path="/scenario" component={ScenarioScreen} />
        <Route path="/custom/check" component={CustomCheckScreen} />
        <Route path="/play/parent" component={ParentTurnScreen} />
        <Route path="/play/pass" component={PassPhoneScreen} />
        <Route path="/play/child" component={ChildTurnScreen} />
        <Route path="/reveal" component={RevealScreen} />
        <Route path="/solo-reveal" component={SoloRevealScreen} />
        <Route path="/talk" component={TalkScreen} />
        <Route path="/rule" component={RuleScreen} />
        <Route path="/done" component={DoneScreen} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider>
        <SessionProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </SessionProvider>
      </LangProvider>
    </QueryClientProvider>
  );
}

export default App;
