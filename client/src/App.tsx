import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import AestheticsPage from "./pages/aesthetics";
import WellnessPage from "./pages/wellness";
import ContactPage from "./pages/contact";
import BlogPage from "./pages/blog";
import PressPage from "./pages/press";
import PackagesPage from "./pages/packages";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about-us" component={AboutPage} />
      <Route path="/aesthetic-treatments" component={AestheticsPage} />
      <Route path="/wellness-treatments" component={WellnessPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/in-the-press" component={PressPage} />
      <Route path="/packages" component={PackagesPage} />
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
