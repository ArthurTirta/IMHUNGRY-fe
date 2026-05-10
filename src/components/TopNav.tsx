import { Link, useLocation } from "@tanstack/react-router";
import { MapPin, User } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/chat/seblak", label: "Chat" },
  { to: "/library", label: "Requirement" },
  { to: "/cook/wellington", label: "Cook" },
] as const;

export function TopNav() {
  const { pathname } = useLocation();
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-primary">IMHUNGRY</Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => {
            const active = pathname.startsWith(l.to.split("/$")[0]);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "text-sm font-medium relative pb-1",
                  active ? "text-primary" : "text-foreground/70 hover:text-foreground",
                )}
              >
                {l.label}
                {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <button className="size-9 grid place-items-center rounded-full text-primary hover:bg-secondary">
            <MapPin className="size-5" />
          </button>
          <button className="size-9 grid place-items-center rounded-full text-primary hover:bg-secondary">
            <User className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}