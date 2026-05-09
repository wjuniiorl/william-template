import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import Home from "./pages/Home";
import ResumoDia from "./pages/ResumoDia";
import Tasks from "./pages/Tasks";
import Clientes from "./pages/Clientes";
import Conversas from "./pages/Conversas";
import CentralIA from "./pages/CentralIA";
import Configuracoes from "./pages/Configuracoes";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster richColors position="top-right" />
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/resumo" element={<ResumoDia />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/clientes" element={<Clientes />} />
              <Route path="/conversas" element={<Conversas />} />
              <Route path="/ia" element={<CentralIA />} />
              <Route path="/configuracoes" element={<Configuracoes />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
