import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";
import { Bell, Search, Flame, WifiOff, Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/lib/store";
import { useEffect, useState } from "react";

export function AppLayout() {
  const correria = useAppStore((s) => s.correria);
  const setCorreria = useAppStore((s) => s.setCorreria);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setOnline((o) => o), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border/60 px-4 bg-background/70 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Pergunte à IA: 'quem está esperando há mais tempo?'"
                  className="pl-9 h-9 bg-card/60"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <label className="hidden md:flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                <Flame className={`h-4 w-4 ${correria ? "text-destructive" : ""}`} />
                <span>Correria do dia</span>
                <Switch checked={correria} onCheckedChange={setCorreria} />
              </label>
              <Badge variant="outline" className="gap-1 text-xs border-success/40 text-success">
                {online ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                Evolution conectada
              </Badge>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive pulse-dot" />
              </Button>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto scrollbar-thin">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
