import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { ChefHat, Star, Globe, Clock, Pencil, Sparkles } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({ meta: [{ title: "Dashboard — IMHUNGRY" }] }),
});

// Mocked aggregate stats — sourced from the new `recipes` table contract.
const stats = {
  menuCreated: 24,
  publishedCount: 11,
  topStars: 612,
};

const recentlyModified = {
  id: "seblak",
  title: "Spicy Seblak Bandung",
  img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=70",
  updatedAt: "Today, 14:30",
  status: "Private" as const,
  steps: 8,
  region: "Jawa Barat",
};

const topPublished = {
  id: "wellington",
  title: "Heritage Roast Chicken",
  img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=70",
  stars: 612,
  publishedAt: "Oct 12, 2023",
  region: "Jakarta Selatan",
};

function StatCard({ icon: Icon, label, value, sub, accent }: { icon: any; label: string; value: string | number; sub?: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] flex flex-col justify-between h-full ${accent ? "bg-gradient-to-br from-primary/10 to-transparent" : ""}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className="size-9 rounded-xl bg-primary/10 grid place-items-center text-primary"><Icon className="size-4" /></div>
      </div>
      <div className="mt-6">
        <div className="text-4xl font-extrabold tracking-tight">{value}</div>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <AppShell>
      <div className="px-6 md:px-8 py-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Your Kitchen Overview</h1>
          <p className="text-muted-foreground mt-1">A snapshot of your culinary creations and community impact.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[minmax(180px,auto)]">
          {/* Row 1: Recently modified — col 1-2 */}
          <div className="md:col-span-2 rounded-2xl border border-border bg-card overflow-hidden shadow-[var(--shadow-soft)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
              <img src={recentlyModified.img} alt={recentlyModified.title} className="w-full h-44 sm:h-full object-cover" />
              <div className="p-5 flex flex-col">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary self-start bg-primary/10 px-2.5 py-1 rounded-full">
                  <Pencil className="size-3" /> Recently Modified
                </span>
                <h2 className="text-xl font-bold mt-3">{recentlyModified.title}</h2>
                <p className="text-xs text-muted-foreground mt-1 inline-flex items-center gap-1.5"><Clock className="size-3" /> {recentlyModified.updatedAt} • {recentlyModified.region}</p>
                <div className="flex flex-wrap gap-2 mt-3 text-xs">
                  <span className="px-2.5 py-1 bg-secondary rounded-md">{recentlyModified.steps} steps</span>
                  <span className="px-2.5 py-1 bg-secondary rounded-md">{recentlyModified.status}</span>
                </div>
                <Link to="/chat/$sessionId" params={{ sessionId: recentlyModified.id }} className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline pt-3">
                  Resume editing <Sparkles className="size-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Row 1: col 3 — menus created */}
          <StatCard icon={ChefHat} label="Menus Created" value={stats.menuCreated} sub="Across all chats" />

          {/* Row 1: col 4 — recipes posted */}
          <StatCard icon={Globe} label="Recipes Posted" value={stats.publishedCount} sub="Live in the global feed" accent />

          {/* Row 2: Top published — col 1-2 */}
          <div className="md:col-span-2 rounded-2xl border border-border bg-card overflow-hidden shadow-[var(--shadow-soft)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 h-full">
              <img src={topPublished.img} alt={topPublished.title} className="w-full h-44 sm:h-full object-cover" />
              <div className="p-5 flex flex-col">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium self-start bg-[oklch(0.55_0.2_290)]/10 text-[oklch(0.55_0.2_290)] px-2.5 py-1 rounded-full">
                  <Globe className="size-3" /> Top Published
                </span>
                <h2 className="text-xl font-bold mt-3">{topPublished.title}</h2>
                <p className="text-xs text-muted-foreground mt-1">{topPublished.region} • Published {topPublished.publishedAt}</p>
                <div className="flex items-center gap-2 mt-3">
                  <Star className="size-5 fill-primary text-primary" />
                  <span className="text-2xl font-bold">{topPublished.stars}</span>
                  <span className="text-xs text-muted-foreground">stars</span>
                </div>
                <Link to="/library" className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline pt-3">
                  View in Book Recipe →
                </Link>
              </div>
            </div>
          </div>

          {/* Row 2: col 3 — top stars value */}
          <StatCard icon={Star} label="Most Stars" value={stats.topStars} sub={`On "${topPublished.title}"`} accent />

          {/* Row 2: col 4 — blank placeholder */}
          <div className="rounded-2xl border border-dashed border-border bg-secondary/30 grid place-items-center text-xs text-muted-foreground">
            Reserved
          </div>
        </div>
      </div>
    </AppShell>
  );
}