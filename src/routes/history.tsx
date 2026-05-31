import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, MessageSquare, Sparkles, ArrowUpDown, Globe, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { historySessions } from "@/mock/history";
import { BookOpen } from "lucide-react";
import heroImg from "@/assets/history-hero.jpg";

export const Route = createFileRoute("/history")({
  component: HistoryPage,
  head: () => ({ meta: [{ title: "Chat History — IMHUNGRY" }] }),
});

function HistoryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "az">("newest");
  const [sessions, setSessions] = useState(historySessions);
  const togglePublish = (id: string) => {
    setSessions((prev) => prev.map((s) => {
      if (s.id !== id) return s;
      const next = !s.published;
      toast.success(next ? "Recipe published to global feed" : "Recipe set to private");
      return { ...s, published: next };
    }));
  };
  const visible = useMemo(() => {
    const f = sessions.filter((s) => s.title.toLowerCase().includes(q.toLowerCase()));
    if (sort === "az") return [...f].sort((a, b) => a.title.localeCompare(b.title));
    return [...f].sort((a, b) => (sort === "newest" ? b.ts - a.ts : a.ts - b.ts));
  }, [q, sort, sessions]);
  return (
    <AppShell>
      <div className="px-8 py-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card mb-8">
          <img
            src={heroImg}
            alt="Open recipe book with floating spices"
            width={1280}
            height={512}
            className="w-full h-40 sm:h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-10">
            <p className="text-xs uppercase tracking-wider text-primary font-semibold">Your Kitchen Journal</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1 max-w-md">Every chat is a recipe in the making.</h2>
          </div>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Chat History</h1>
            <p className="text-muted-foreground mt-1">Pick up where your culinary imagination left off.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name..." className="pl-11 h-12 rounded-full bg-card" />
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
              <SelectTrigger className="h-12 rounded-full bg-card sm:w-44">
                <ArrowUpDown className="size-4 mr-1 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest first</SelectItem>
                <SelectItem value="oldest">Oldest first</SelectItem>
                <SelectItem value="az">Name (A–Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 mb-8">
          <Button asChild size="lg" className="h-12 rounded-full text-base">
            <Link to="/chat/$sessionId" params={{ sessionId: "seblak" }}><Plus className="size-5" /> Start Cooking</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full text-base border-primary text-primary hover:bg-primary/5">
            <Link to="/library" search={{ tab: "mine" }}><BookOpen className="size-5" /> View My Recipes</Link>
          </Button>
        </div>
        {visible.length === 0 && (
          <div className="text-center text-muted-foreground py-16 bg-card rounded-2xl border border-border">No chats match "{q}".</div>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((s) => (
            <div key={s.id} className="bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-shadow">
              <div className="relative h-44">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                {s.recipeId && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-background/90 backdrop-blur text-foreground px-2.5 py-1 rounded-md text-xs font-medium">
                    <Sparkles className="size-3 text-[oklch(0.55_0.2_290)]" /> AI Recipe
                  </span>
                )}
                {s.recipeId && s.published && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-[oklch(0.6_0.14_160)] text-white px-2.5 py-1 rounded-md text-xs font-medium">
                    <Globe className="size-3" /> Global
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs text-muted-foreground">{s.date}</p>
                <h3 className="text-lg font-bold mt-1 mb-3">{s.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {s.chips.map((c) => (
                    <span key={c.label} className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md border border-border ${c.warm ? "text-primary" : "text-foreground/70"}`}>
                      <c.icon className="size-3" /> {c.label}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  <Button asChild variant="outline" className="w-full rounded-full h-10 border-primary text-primary hover:bg-primary/5">
                    <Link to="/chat/$sessionId" params={{ sessionId: s.id }}><MessageSquare className="size-4" /> Continue Chat</Link>
                  </Button>
                  {s.recipeId && (
                    <Button
                      onClick={() => togglePublish(s.id)}
                      variant={s.published ? "secondary" : "default"}
                      className="w-full rounded-full h-10"
                    >
                      {s.published ? (<><Check className="size-4" /> Published — Make Private</>) : (<><Globe className="size-4" /> Upload to Global Feed</>)}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}