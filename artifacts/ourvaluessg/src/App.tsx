import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SettingsProvider } from "./context/SettingsContext";
import { SessionProvider } from "./context/SessionContext";
import { LangToggle } from "./components/LangToggle";
import { SettingsMenu } from "./components/SettingsMenu";
import { FacilitatorOverlay } from "./components/FacilitatorOverlay";

import { HomeScreen } from "./routes/HomeScreen";
import { WorkshopScreen } from "./routes/WorkshopScreen";
import { ScenarioScreen } from "./routes/ScenarioScreen";
import { CustomCheckScreen } from "./routes/CustomCheckScreen";
import { ParentTurnScreen } from "./routes/ParentTurnScreen";
import { PassPhoneScreen } from "./routes/PassPhoneScreen";
import { ChildTurnScreen } from "./routes/ChildTurnScreen";
import { RevealScreen } from "./routes/RevealScreen";
import { SoloRevealScreen } from "./routes/SoloRevealScreen";
import { TalkScreen } from "./routes/TalkScreen";
import { RuleScreen } from "./routes/RuleScreen";
import { DoneScreen } from "./routes/DoneScreen";
import { InsightsScreen } from "./routes/InsightsScreen";
import NotFound from "./routes/not-found";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();

  return (
    <div className="phone-container">
      <div className="flex items-center justify-between mb-6">
        <SettingsMenu />
        <LangToggle />
      </div>

      {/* key drives the fade-slide transition on every route change */}
      <div key={location} className="page-transition flex-1 flex flex-col min-h-0">
        <Switch>
          <Route path="/" component={HomeScreen} />
          <Route path="/workshop" component={WorkshopScreen} />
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
          <Route path="/insights" component={InsightsScreen} />
          <Route component={NotFound} />
        </Switch>
      </div>

      <FacilitatorOverlay />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <SessionProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </SessionProvider>
      </SettingsProvider>
    </QueryClientProvider>
  );
}

export default App;
