import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SessionProvider } from "./context/SessionContext";
import { LangProvider } from "./context/LangContext";
import { FacilitatorProvider } from "./context/FacilitatorContext";
import { LangToggle } from "./components/LangToggle";
import { SettingsMenu } from "./components/SettingsMenu";
import { FacilitatorOverlay } from "./components/FacilitatorOverlay";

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
import { InsightsScreen } from "./pages/InsightsScreen";
import NotFound from "@/pages/not-found";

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
      <LangProvider>
        <FacilitatorProvider>
          <SessionProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
          </SessionProvider>
        </FacilitatorProvider>
      </LangProvider>
    </QueryClientProvider>
  );
}

export default App;
