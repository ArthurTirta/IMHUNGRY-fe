import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import {
  ChefHat, Star, Globe, Clock, Pencil, Sparkles, Loader2, Heart,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { format, parseISO } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  getDashboard, getCurrentUserId, type DashboardData, type DashboardRecipeHighlight,
} from "@/lib/api";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({ meta: [{ title: "Dashboard — IMHUNGRY" }] }),
});

function ytThumb(videoId: string) {
  return videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=70";
}

function fmtDate(iso: string) {
  try {
    return format(parseISO(iso), "d MMM yyyy, HH:mm", { locale: idLocale });
  } catch {
    return iso;
  }
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: typeof ChefHat;
  label: string;
  value: string | number;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl md:rounded-2xl border border-border bg-card p-3 md:p-6 shadow-(--shadow-soft) flex flex-col justify-between h-full min-h-[120px] md:min-h-[180px] ${
        accent ? "bg-linear-to-br from-primary/10 to-transparent" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-1">
        <span className="text-[10px] md:text-sm font-medium text-muted-foreground leading-tight">{label}</span>
        <div className="size-7 md:size-9 shrink-0 rounded-lg md:rounded-xl bg-primary/10 grid place-items-center text-primary">
          <Icon className="size-3 md:size-4" />
        </div>
      </div>
      <div className="mt-3 md:mt-6">
        <div className="text-2xl md:text-4xl font-extrabold tracking-tight">{value}</div>
        {sub && <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 md:mt-1 line-clamp-2">{sub}</p>}
      </div>
    </div>
  );
}

function RecipeHighlightCard({
  item,
  badge,
  badgeIcon: BadgeIcon,
  badgeClass,
  footer,
}: {
  item: DashboardRecipeHighlight;
  badge: string;
  badgeIcon: typeof Pencil;
  badgeClass: string;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:grid sm:grid-cols-2 h-full">
      <img
        src={ytThumb(item.video_id)}
        alt={item.title}
        className="w-full aspect-square sm:aspect-auto sm:h-full max-h-36 sm:max-h-none object-cover"
      />
      <div className="p-2.5 md:p-5 flex flex-col">
        <span
          className={`inline-flex items-center gap-1 text-[10px] md:text-xs font-medium self-start px-2 py-0.5 md:px-2.5 md:py-1 rounded-full ${badgeClass}`}
        >
          <BadgeIcon className="size-2.5 md:size-3" /> {badge}
        </span>
        <h2 className="text-xs sm:text-sm md:text-xl font-bold mt-1.5 md:mt-3 line-clamp-2">{item.title}</h2>
        <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 md:mt-1 inline-flex items-center gap-1 flex-wrap">
          <Clock className="size-2.5 md:size-3 shrink-0" />
          <span className="line-clamp-1">{fmtDate(item.created_at)}</span>
        </p>
        <div className="flex flex-wrap gap-1 md:gap-2 mt-1.5 md:mt-3 text-[10px] md:text-xs">
          <span className="px-1.5 py-0.5 md:px-2.5 md:py-1 bg-secondary rounded-md">{item.steps} langkah</span>
          <span className="px-1.5 py-0.5 md:px-2.5 md:py-1 bg-secondary rounded-md">
            {item.visibility === 1 ? "Public" : "Private"}
          </span>
        </div>
        <div className="mt-auto pt-2 md:pt-3">{footer}</div>
      </div>
    </div>
  );
}

function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const userId = getCurrentUserId();

  useEffect(() => {
    if (!userId) {
      setData(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    getDashboard()
      .then(setData)
      .catch((e) => toast.error("Gagal memuat dashboard: " + e.message))
      .finally(() => setLoading(false));
  }, [userId]);

  const stats = data?.stats;
  const recent = data?.recently_modified;
  const top = data?.top_published;

  return (
    <AppShell>
      <div className="px-4 py-6 md:px-8 md:py-8 max-w-7xl mx-auto">
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Your Kitchen Overview</h1>
          <p className="text-muted-foreground mt-1">
            A snapshot of your culinary creations and community impact.
          </p>
        </div>

        {loading && (
          <div className="flex justify-center py-24">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {!loading && data && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-5 auto-rows-[minmax(120px,auto)] md:auto-rows-[minmax(180px,auto)]">
            {/* Recently modified */}
            <div className="col-span-2 rounded-xl md:rounded-2xl border border-border bg-card overflow-hidden shadow-(--shadow-soft)">
              {recent ? (
                <RecipeHighlightCard
                  item={recent}
                  badge="Recently Modified"
                  badgeIcon={Pencil}
                  badgeClass="text-primary bg-primary/10"
                  footer={
                    <Link
                      to="/chat/$sessionId"
                      params={{ sessionId: recent.session_id }}
                      className="inline-flex items-center gap-1 text-[10px] md:text-sm font-medium text-primary hover:underline"
                    >
                      Resume <Sparkles className="size-3" />
                    </Link>
                  }
                />
              ) : (
                <div className="p-8 text-center text-muted-foreground h-full grid place-items-center">
                  <div>
                    <Pencil className="size-8 mx-auto mb-3 opacity-40" />
                    <p className="text-sm">Belum ada resep. Mulai chat dengan AI Chef!</p>
                    <Link
                      to="/chat/$sessionId"
                      params={{ sessionId: "new" }}
                      className="inline-block mt-3 text-sm font-medium text-primary hover:underline"
                    >
                      Mulai Masak →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <StatCard
              icon={ChefHat}
              label="Menus Created"
              value={stats?.menu_created ?? 0}
              sub="Resep dari chat AI"
            />

            <StatCard
              icon={Globe}
              label="Recipes Posted"
              value={stats?.published_count ?? 0}
              sub="Live in the global feed"
              accent
            />

            {/* Top published */}
            <div className="col-span-2 rounded-xl md:rounded-2xl border border-border bg-card overflow-hidden shadow-(--shadow-soft)">
              {top ? (
                <RecipeHighlightCard
                  item={top}
                  badge="Top Published"
                  badgeIcon={Globe}
                  badgeClass="bg-[oklch(0.55_0.2_290)]/10 text-[oklch(0.55_0.2_290)]"
                  footer={
                    <div className="space-y-1.5 md:space-y-3">
                      <div className="flex items-center gap-1.5">
                        <Star className="size-3.5 md:size-5 fill-primary text-primary" />
                        <span className="text-lg md:text-2xl font-bold">{top.stars}</span>
                        <span className="text-[10px] md:text-xs text-muted-foreground">stars</span>
                      </div>
                      <Link
                        to="/cook/$tutorialId"
                        params={{ tutorialId: top.recipe_id }}
                        className="inline-flex items-center gap-1 text-[10px] md:text-sm font-medium text-primary hover:underline"
                      >
                        Cook →
                      </Link>
                    </div>
                  }
                />
              ) : (
                <div className="p-8 text-center text-muted-foreground h-full grid place-items-center">
                  <div>
                    <Globe className="size-8 mx-auto mb-3 opacity-40" />
                    <p className="text-sm">Belum ada resep yang dipublish.</p>
                    <Link
                      to="/library"
                      search={{ tab: "mine" }}
                      className="inline-block mt-3 text-sm font-medium text-primary hover:underline"
                    >
                      Kelola resep saya →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <StatCard
              icon={Star}
              label="Most Stars"
              value={stats?.top_stars ?? 0}
              sub={top ? `On "${top.title}"` : "Publish a recipe to get stars"}
              accent
            />

            <Link
              to="/favorites"
              className="rounded-xl md:rounded-2xl border border-border bg-card p-3 md:p-6 shadow-(--shadow-soft) flex flex-col justify-between h-full min-h-[120px] md:min-h-[180px] hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] md:text-sm font-medium text-muted-foreground leading-tight">Starred Recipes</span>
                <div className="size-7 md:size-9 shrink-0 rounded-lg md:rounded-xl bg-primary/10 grid place-items-center text-primary">
                  <Heart className="size-3 md:size-4" />
                </div>
              </div>
              <div className="mt-3 md:mt-6">
                <div className="text-2xl md:text-4xl font-extrabold tracking-tight">
                  {stats?.starred_count ?? 0}
                </div>
                <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5 md:mt-1">From global feed</p>
              </div>
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
