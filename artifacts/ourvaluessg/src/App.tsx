import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "./context/SessionContext";

import { HomeScreen } from "./pages/HomeScreen";
import { ScenarioScreen } from "./pages/ScenarioScreen";
import { ParentTurnScreen } from "./pages/ParentTurnScreen";
import { PassPhoneScreen } from "./pages/PassPhoneScreen";
import { ChildTurnScreen } from "./pages/ChildTurnScreen";
import { RevealScreen } from "./pages/RevealScreen";
import { TalkScreen } from "./pages/TalkScreen";
import { RuleScreen } from "./pages/RuleScreen";
import { DoneScreen } from "./pages/DoneScreen";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="phone-container">
      <Switch>
        <Route path="/" component={HomeScreen} />
        <Route path="/scenario" component={ScenarioScreen} />
        <Route path="/play/parent" component={ParentTurnScreen} />
        <Route path="/play/pass" component={PassPhoneScreen} />
        <Route path="/play/child" component={ChildTurnScreen} />
        <Route path="/reveal" component={RevealScreen} />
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
      <SessionProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </SessionProvider>
    </QueryClientProvider>
  );
}

export default App;
