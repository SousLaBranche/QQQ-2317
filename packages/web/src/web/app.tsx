import { Route, Switch } from "wouter";
import Boutique from "./pages/boutique";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/"><Boutique /></Route>
        <Route path="/recettes"><Boutique page="recettes" /></Route>
        <Route path="/guide-des-sirops"><Boutique page="guide" /></Route>
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;
