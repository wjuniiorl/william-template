import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Ingressos from "./pages/Ingressos";
import Credenciais from "./pages/Credenciais";
import CadastroFacial from "./pages/CadastroFacial";
import ControleAcesso from "./pages/ControleAcesso";
import Relatorios from "./pages/Relatorios";
import Setores from "./pages/Setores";
import Configuracoes from "./pages/Configuracoes";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ingressos" element={<Ingressos />} />
            <Route path="/credenciais" element={<Credenciais />} />
            <Route path="/facial" element={<CadastroFacial />} />
            <Route path="/acesso" element={<ControleAcesso />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/setores" element={<Setores />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
