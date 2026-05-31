import { Link, useLocation } from "@tanstack/react-router";
import { ChefHat, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggleIcon } from "@/components/ThemeToggle";
import { getValidAuthSession } from "@/lib/api";

export function PublicNav() {
  const { pathname } = useLocation();
  const [session, setSession] = useState(() => getValidAuthSession());
  const onLoginPage = pathname === "/login";
  const onRegisterPage = pathname === "/register";

  useEffect(() => {
    setSession(getValidAuthSession());
  }, [pathname]);

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 py-4 gap-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-9 rounded-lg bg-gradient-to-br from-primary to-[oklch(0.76_0.18_45)] grid place-items-center">
            <ChefHat className="size-4 text-primary-foreground" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-primary">IMHUNGRY</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggleIcon />
          {session ? (
            <>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted-foreground max-w-[140px] truncate">
                <User className="size-3.5 shrink-0 text-primary" />
                {session.username}
              </span>
              <Button asChild size="sm" className="rounded-full">
                <Link to="/dashboard">My Kitchen</Link>
              </Button>
            </>
          ) : onLoginPage ? (
            <Button asChild size="sm" className="rounded-full">
              <Link to="/register">Sign Up</Link>
            </Button>
          ) : (
            <Button asChild variant={onRegisterPage ? "default" : "ghost"} size="sm" className="rounded-full">
              <Link to="/login">Log in</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
