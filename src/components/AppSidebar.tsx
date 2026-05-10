import { Link, useLocation } from "@tanstack/react-router";
import { Home, MessageSquare, UtensilsCrossed, Star, Settings, HelpCircle, ChefHat } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/history", label: "Chat History", icon: MessageSquare },
  { to: "/library", label: "Book Recipe", icon: UtensilsCrossed },
  { to: "/favorites", label: "Favorites", icon: Star },
] as const;

export function AppSidebar() {
  const { pathname } = useLocation();
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar px-4 py-6">
      <Link to="/" className="flex items-center gap-3 px-2 mb-8">
        <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-[oklch(0.76_0.18_45)] grid place-items-center shadow-[var(--shadow-glow)]">
          <ChefHat className="size-5 text-primary-foreground" />
        </div>
        <div>
          <div className="font-bold text-primary tracking-wide">IMHUNGRY AI</div>
          <div className="text-xs text-muted-foreground">Culinary Intelligence</div>
        </div>
      </Link>
      <nav className="flex flex-col gap-1 flex-1">
        {nav.map(({ to, label, icon: Icon }) => {
          const active = pathname === to || (to !== "/" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-secondary",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="flex flex-col gap-1 pt-4 border-t border-border">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-secondary">
          <Settings className="size-4" /> Settings
        </button>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-secondary">
          <HelpCircle className="size-4" /> Support
        </button>
      </div>
    </aside>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}