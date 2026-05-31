import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { LogOut, MessageSquare, UtensilsCrossed, Star, Settings, HelpCircle, ChefHat, Menu, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useState } from "react";
import { ThemeToggle, ThemeToggleIcon } from "@/components/ThemeToggle";
import { logout } from "@/lib/api";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/library", label: "Book Recipe", icon: UtensilsCrossed },
  { to: "/favorites", label: "Favorites", icon: Star },
  { to: "/history", label: "Chat History", icon: MessageSquare },
] as const;

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLeave = () => {
    logout();
    onNavigate?.();
    navigate({ to: "/" });
  };

  return (
    <div className="flex flex-col h-full px-4 py-6 overflow-hidden">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-3 px-2 mb-8">
        <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-[oklch(0.76_0.18_45)] grid place-items-center shadow-[var(--shadow-glow)]">
          <ChefHat className="size-5 text-primary-foreground" />
        </div>
        <div>
          <div className="font-bold text-primary tracking-wide">IMHUNGRY AI</div>
          <div className="text-xs text-muted-foreground">Culinary Intelligence</div>
        </div>
      </Link>
      <nav className="flex flex-col gap-1 flex-1 min-h-0 overflow-y-auto">
        {nav.map(({ to, label, icon: Icon }) => {
          const active = pathname === to || pathname.startsWith(to + "/");
          return (
            <Link
              key={to}
              to={to}
              onClick={onNavigate}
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
        <ThemeToggle />
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-secondary">
          <Settings className="size-4" /> Settings
        </button>
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-secondary">
          <HelpCircle className="size-4" /> Support
        </button>
        <button
          type="button"
          onClick={handleLeave}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 w-full text-left"
        >
          <LogOut className="size-4" /> Leave
        </button>
      </div>
    </div>
  );
}

export function AppSidebar() {
  return (
    <aside className="hidden md:flex sticky top-0 h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar overflow-hidden">
      <SidebarBody />
    </aside>
  );
}

export function MobileTopBar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-background/90 backdrop-blur sticky top-0 z-30">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button aria-label="Open menu" className="size-10 grid place-items-center rounded-lg hover:bg-secondary">
            <Menu className="size-5" />
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72 bg-sidebar [&>button]:hidden">
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <SheetDescription className="sr-only">IMHUNGRY app navigation</SheetDescription>
          <SidebarBody onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link to="/" className="text-lg font-extrabold text-primary">IMHUNGRY</Link>
      <ThemeToggleIcon />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <MobileTopBar />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}