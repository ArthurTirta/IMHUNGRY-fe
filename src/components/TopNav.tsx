import { Link, useLocation } from "@tanstack/react-router";
import { MapPin, User, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useState } from "react";
import { ThemeToggleIcon } from "@/components/ThemeToggle";

const links = [
  { to: "/chat/seblak", label: "Chat" },
  { to: "/library", label: "Requirement" },
  { to: "/cook/wellington", label: "Cook" },
] as const;

export function TopNav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-4 gap-3">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button aria-label="Open menu" className="md:hidden size-10 grid place-items-center rounded-lg hover:bg-secondary">
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">Application navigation</SheetDescription>
              <nav className="flex flex-col gap-2 mt-8">
                {links.map((l) => (
                  <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-secondary">
                    {l.label}
                  </Link>
                ))}
                <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-secondary">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-foreground text-center">Sign Up</Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link to="/" className="text-xl md:text-2xl font-extrabold tracking-tight text-primary">IMHUNGRY</Link>
        </div>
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
        <div className="flex items-center gap-1 md:gap-3">
          <ThemeToggleIcon />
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