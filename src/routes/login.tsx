import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { TopNav } from "@/components/TopNav";
import { User, Lock, Eye } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Log In — IMHUNGRY" }] }),
});

function LoginPage() {
  const [show, setShow] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div className="relative rounded-2xl overflow-hidden h-[520px] shadow-[var(--shadow-elevated)]">
          <img src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80" alt="Steaming ramen" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <h2 className="text-2xl font-bold">Master Your Kitchen.</h2>
            <p className="text-sm opacity-90 mt-2">Experience modern culinary intelligence designed for the tactile, passionate home chef.</p>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-10 shadow-[var(--shadow-soft)] border border-border">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">Log in to continue your culinary journey.</p>
          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <Label>Username or Email</Label>
              <div className="relative">
                <User className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-10 h-12 rounded-xl bg-secondary/60" placeholder="chef@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input type={show ? "text" : "password"} className="pl-10 pr-10 h-12 rounded-xl bg-secondary/60" placeholder="••••••••" />
                <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Eye className="size-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground"><Checkbox /> Remember me</label>
              <a href="#" className="text-primary font-medium">Forgot password?</a>
            </div>
            <Button asChild size="lg" className="w-full h-12 rounded-xl text-base">
              <Link to="/history">Log In</Link>
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Don't have an account? <Link to="/register" className="text-primary font-semibold">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}