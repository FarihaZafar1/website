import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Footer from "@/components/Footer";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import AestheticsPage from "./pages/aesthetics";
import WellnessPage from "./pages/wellness";
import ContactPage from "./pages/contact";
import BlogPage from "./pages/blog";
import PressPage from "./pages/press";
import PackagesPage from "./pages/packages";
import SurgicalPage from "./pages/surgical";
import NonSurgicalPage from "./pages/non-surgical";
import TeamPage from "./pages/team";
import NotFound from "./pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about-us" component={AboutPage} />
      <Route path="/aesthetics" component={AestheticsPage} />
      <Route path="/wellness-treatments" component={WellnessPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/in-the-press" component={PressPage} />
      <Route path="/packages" component={PackagesPage} />
      <Route path="/surgical" component={SurgicalPage} />
      <Route path="/non-surgical" component={NonSurgicalPage} />
      <Route path="/our-team" component={TeamPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
          <div className="flex-1">
            <Toaster />
            <Router />
          </div>
          <Footer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
