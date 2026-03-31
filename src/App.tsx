import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Engine from "./pages/Engine.tsx";
import Docs from "./pages/Docs.tsx";
import Terms from "./pages/Terms.tsx";
import Privacy from "./pages/Privacy.tsx";
import NotFound from "./pages/NotFound.tsx";
import { CommandPalette } from "./components/CommandPalette.tsx";
import { useEffect } from "react";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [pathname, hash]);

  return null;
};

const queryClient = new QueryClient();

const SignatureBackground = () => (
  <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none opacity-40">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full animate-pulse capitalize" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full animate-pulse delay-700" />
    <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-secondary/5 blur-[100px] rounded-full animate-pulse delay-500" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner position="top-right" expand={true} richColors theme="light" />
      <BrowserRouter>
        <SignatureBackground />
        <CommandPalette />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/engine" element={<Engine />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/legal" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
