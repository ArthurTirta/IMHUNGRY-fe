import { createFileRoute, Link } from "@tanstack/react-router";
import { TopNav } from "@/components/TopNav";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bookmark, Check, Clock, ChefHat, DollarSign, ArrowLeft, MessageCircleQuestion, Pause } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/cook/$tutorialId")({
  component: CookMode,
  head: () => ({ meta: [{ title: "Cook Mode — IMHUNGRY" }] }),
});

const stepsData = [
  { n: 1, title: "Prep the Beef", desc: "Season the beef tenderloin generously with salt and pepper. Sear on all sides in a hot skillet with oil until browned.", done: true },
  { n: 2, title: "Make Duxelles", desc: "Finely chop the mushrooms, shallots, and thyme. Sauté in butter until all moisture has evaporated and the mixture is a dry paste.", current: true, timer: { label: "COOK DOWN MUSHROOMS", value: 263 } },
  { n: 3, title: "Wrap and Chill", desc: "Lay out prosciutto, spread duxelles, and wrap the beef tightly. Chill in the fridge to set the shape." },
  { n: 4, title: "Pastry & Bake", desc: "Wrap the chilled log in puff pastry, brush with egg wash, score the top, and bake until golden brown." },
];

function fmt(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

function CookMode() {
  const [time, setTime] = useState(263);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setTime((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [paused]);
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <div>
          <div className="relative rounded-2xl overflow-hidden bg-foreground aspect-video shadow-[var(--shadow-elevated)]">
            <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80" alt="Chef cooking" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-foreground/30">
              <div className="h-full bg-primary" style={{ width: "32%" }} />
            </div>
          </div>
          <div className="mt-5 bg-card rounded-2xl p-6 border border-border shadow-[var(--shadow-soft)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold">Classic Beef Wellington</h1>
                <p className="text-sm text-muted-foreground mt-1 max-w-md">A tender filet mignon wrapped in mushroom duxelles, prosciutto, and crisp puff pastry. Perfect for a special occasion.</p>
              </div>
              <button className="size-9 grid place-items-center rounded-full border border-primary text-primary hover:bg-primary/5"><Bookmark className="size-4" /></button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                { icon: Clock, label: "1h 45m" },
                { icon: ChefHat, label: "Hard" },
                { icon: DollarSign, label: "$45 Est.", warm: true },
              ].map((c) => (
                <span key={c.label} className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-border ${c.warm ? "text-primary bg-primary/5" : "text-foreground/70"}`}>
                  <c.icon className="size-3" /> {c.label}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-between items-center">
            <Button asChild size="lg" className="rounded-full h-12 px-6">
              <Link to="/history"><ArrowLeft className="size-4" /> Back</Link>
            </Button>
            <Button size="lg" variant="secondary" className="rounded-full h-12 px-6 bg-foreground text-background hover:bg-foreground/90">
              <MessageCircleQuestion className="size-4" /> Ask AI Chef
            </Button>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Interactive Steps</h2>
            <div className="inline-flex items-center gap-2 text-xs bg-secondary px-3 py-1.5 rounded-md">
              Auto-scroll On <Switch defaultChecked />
            </div>
          </div>
          <div className="space-y-3">
            {stepsData.map((s) => (
              <div key={s.n} className={`bg-card rounded-2xl p-5 border ${s.current ? "border-l-4 border-l-primary border-border" : "border-border"} shadow-[var(--shadow-soft)]`}>
                <div className="flex gap-4">
                  <div className={`size-8 rounded-full grid place-items-center text-sm font-bold shrink-0 ${s.done ? "bg-secondary text-muted-foreground" : s.current ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70"}`}>
                    {s.done ? <Check className="size-4" /> : s.n}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold">Step {s.n}: {s.title}</h3>
                      {s.current && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-md font-medium">Current</span>}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{s.desc}</p>
                    {s.timer && (
                      <div className="mt-4 bg-secondary/60 rounded-xl p-4 border border-border">
                        <div className="h-1 bg-border rounded-full overflow-hidden mb-3">
                          <div className="h-full bg-primary" style={{ width: `${(time / s.timer.value) * 100}%` }} />
                        </div>
                        <p className="text-center text-xs font-semibold tracking-wider text-muted-foreground">{s.timer.label}</p>
                        <p className="text-center text-5xl font-bold text-primary tabular-nums my-2">{fmt(time)}</p>
                        <div className="flex gap-2 mt-3">
                          <Button variant="secondary" size="sm" className="flex-1 rounded-full" onClick={() => setTime((t) => t + 60)}>+1 Min</Button>
                          <Button size="sm" className="flex-1 rounded-full" onClick={() => setPaused((p) => !p)}>
                            <Pause className="size-3" /> {paused ? "Resume" : "Pause"}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}