import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Booking from "@/pages/booking";
import AdvisorConsole from "@/pages/advisor";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/booking" component={Booking} />
      <Route path="/advisor" component={AdvisorConsole} />
      {/* Placeholder pages for History/Rewards so links don't 404 immediately */}
      <Route path="/history" component={() => <div className="p-10 text-center text-white">History (Coming Soon)</div>} />
      <Route path="/rewards" component={() => <div className="p-10 text-center text-white">Rewards (Coming Soon)</div>} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
