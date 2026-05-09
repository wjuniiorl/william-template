import {
  LayoutDashboard,
  Calendar,
  ListChecks,
  Users,
  MessageSquare,
  Sparkles,
  Settings,
  Zap,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const main = [
  { title: "Home", url: "/", icon: LayoutDashboard },
  { title: "Resumo do dia", url: "/resumo", icon: Calendar },
  { title: "Tasks", url: "/tasks", icon: ListChecks },
  { title: "Clientes", url: "/clientes", icon: Users },
  { title: "Conversas", url: "/conversas", icon: MessageSquare },
];

const intel = [
  { title: "Central IA", url: "/ia", icon: Sparkles },
  { title: "Configurações", url: "/configuracoes", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const renderItems = (items: typeof main) => (
    <SidebarMenu>
      {items.map((item) => {
        const active = location.pathname === item.url;
        return (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild isActive={active}>
              <NavLink
                to={item.url}
                end
                className={cn(
                  "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent/60 transition-colors",
                  active && "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.title}</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarContent>
        <div className={cn("flex items-center gap-2 px-4 py-5", collapsed && "justify-center")}>
          <div className="relative h-8 w-8 rounded-lg bg-primary/15 border border-primary/30 grid place-items-center">
            <Zap className="h-4 w-4 text-primary" />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-primary pulse-dot" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-sm font-bold tracking-tight text-sidebar-accent-foreground">Zaplytics</h1>
              <p className="text-[10px] text-sidebar-muted">WhatsApp · IA · N8N</p>
            </div>
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Operação</SidebarGroupLabel>
          <SidebarGroupContent>{renderItems(main)}</SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Inteligência</SidebarGroupLabel>
          <SidebarGroupContent>{renderItems(intel)}</SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
