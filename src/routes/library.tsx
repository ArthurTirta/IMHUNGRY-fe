import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Search, MapPin, Star, ArrowUpDown, Globe, Lock, Pencil, Loader2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
  getPublicLibrary, getMyLibrary, getStarredLibrary, publishRecipe, unpublishRecipe, toggleStar,
  getCurrentUserId, type LibraryItem,
} from "@/lib/api";

export const Route = createFileRoute("/library")({
  component: LibraryPage,
  head: () => ({ meta: [{ title: "Community Feed — IMHUNGRY" }] }),
  validateSearch: (s: Record<string, unknown>) => ({
    tab: (s.tab === "mine" ? "mine" : "global") as "mine" | "global",
  }),
});

type Tab = "global" | "mine";

function ytThumb(videoId: string) {
  return videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=70";
}

function fmtPrice(n: number) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(n);
}

function LibraryPage() {
  const { tab: initialTab } = Route.useSearch();
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"stars" | "az">("stars");
  const [tab, setTab] = useState<Tab>(initialTab);

  const [globalRecipes, setGlobalRecipes] = useState<LibraryItem[]>([]);
  const [myRecipes, setMyRecipes] = useState<LibraryItem[]>([]);
  const [loadingGlobal, setLoadingGlobal] = useState(false);
  const [loadingMine, setLoadingMine] = useState(false);
  const [starredIds, setStarredIds] = useState<Set<string>>(new Set());

  const userId = getCurrentUserId();

  useEffect(() => { setTab(initialTab); }, [initialTab]);

  // Load global feed — re-fetch when userId changes (user switch)
  useEffect(() => {
    setLoadingGlobal(true);
    setGlobalRecipes([]);
    getPublicLibrary()
      .then(setGlobalRecipes)
      .catch((e) => toast.error("Gagal memuat global feed: " + e.message))
      .finally(() => setLoadingGlobal(false));
  }, [userId]);

  // Sync starred state dari backend
  useEffect(() => {
    if (!userId) {
      setStarredIds(new Set());
      return;
    }
    getStarredLibrary()
      .then((items) => setStarredIds(new Set(items.map((r) => r.id))))
      .catch(() => setStarredIds(new Set()));
  }, [userId]);

  // Load mine when tab is "mine" or userId changes
  useEffect(() => {
    if (tab !== "mine") return;
    if (!userId) { setMyRecipes([]); return; }
    setLoadingMine(true);
    setMyRecipes([]);
    getMyLibrary()
      .then(setMyRecipes)
      .catch((e) => toast.error("Gagal memuat resep Anda: " + e.message))
      .finally(() => setLoadingMine(false));
  }, [tab, userId]);

  const handleTogglePublish = async (r: LibraryItem) => {
    const isPublic = r.visibility === 1;
    try {
      if (isPublic) {
        await unpublishRecipe(r.id);
        toast.success(`"${r.title}" diset ke private`);
      } else {
        await publishRecipe(r.id);
        toast.success(`"${r.title}" sekarang public`);
      }
      // Refresh daftar mine setelah toggle
      const updated = await getMyLibrary();
      setMyRecipes(updated);
    } catch (e: unknown) {
      toast.error("Gagal mengubah visibilitas: " + (e instanceof Error ? e.message : String(e)));
    }
  };

  const handleToggleStar = async (r: LibraryItem) => {
    try {
      const res = await toggleStar(r.id);
      const isNowStarred = res.message.toLowerCase().includes("ditambahkan");
      setStarredIds((prev) => {
        const next = new Set(prev);
        isNowStarred ? next.add(r.id) : next.delete(r.id);
        return next;
      });
      setGlobalRecipes((prev) =>
        prev.map((item) =>
          item.id === r.id ? { ...item, stars: res.new_total_stars } : item,
        ),
      );
    } catch (e: unknown) {
      toast.error("Gagal toggle bintang: " + (e instanceof Error ? e.message : String(e)));
    }
  };

  const source = tab === "global" ? globalRecipes : myRecipes;
  const loading = tab === "global" ? loadingGlobal : loadingMine;

  const visible = useMemo(() => {
    const f = source.filter((r) =>
      r.title.toLowerCase().includes(q.toLowerCase()) ||
      r.creator.toLowerCase().includes(q.toLowerCase()),
    );
    const arr = [...f];
    if (sort === "stars") arr.sort((a, b) => b.stars - a.stars);
    if (sort === "az") arr.sort((a, b) => a.title.localeCompare(b.title));
    return arr;
  }, [q, sort, source]);

  return (
    <AppShell>
      <div className="px-4 py-6 md:px-8 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold">Book Recipe</h1>
        <p className="text-muted-foreground mt-1">Browse the global feed or manage your private kitchen.</p>

        {/* Tab selector */}
        <div className="inline-flex bg-secondary rounded-full p-1 mt-5">
          {([
            { id: "global", label: "Global Recipe", icon: Globe },
            { id: "mine", label: "Mine Recipe", icon: Lock },
          ] as const).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-card text-foreground shadow-(--shadow-soft)"
                  : "text-muted-foreground"
              }`}
            >
              <t.icon className="size-3.5" /> {t.label}
            </button>
          ))}
        </div>

        {/* Search + Sort */}
        <div className="flex flex-wrap gap-3 mt-6">
          <div className="relative flex-1 min-w-64">
            <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or creator..."
              className="pl-11 h-11 rounded-full bg-card"
            />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
            <SelectTrigger className="h-11 rounded-full bg-card w-52">
              <ArrowUpDown className="size-4 mr-1 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="stars">Most stars</SelectItem>
              <SelectItem value="az">Name (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Empty state */}
        {!loading && visible.length === 0 && (
          <div className="text-center text-muted-foreground py-16 mt-8 bg-card rounded-2xl border border-border">
            {q
              ? `Tidak ada resep yang cocok dengan "${q}".`
              : tab === "mine"
              ? "Belum ada resep. Mulai chat dengan AI Chef untuk membuat resep!"
              : "Belum ada resep yang dipublish ke global feed."}
          </div>
        )}

        {/* Cards */}
        {!loading && visible.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-5 mt-6 md:mt-8">
            {visible.map((r) => (
              <div
                key={r.id}
                className="group bg-card rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-(--shadow-soft) hover:shadow-(--shadow-elevated) transition-shadow flex flex-col"
              >
                {/* Thumbnail */}
                <Link to="/cook/$tutorialId" params={{ tutorialId: r.id }} className="block">
                  <div className="relative aspect-square sm:aspect-4/3 overflow-hidden">
                    <img
                      src={ytThumb(r.video_id)}
                      alt={r.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {tab === "mine" && (
                      <span
                        className={`absolute top-1.5 left-1.5 md:top-3 md:left-3 inline-flex items-center gap-0.5 md:gap-1 px-1.5 py-0.5 md:px-2.5 md:py-1 rounded text-[10px] md:text-xs font-medium ${
                          r.visibility === 1
                            ? "bg-[oklch(0.6_0.14_160)] text-white"
                            : "bg-foreground/80 text-background"
                        }`}
                      >
                        {r.visibility === 1
                          ? <><Globe className="size-2.5 md:size-3" /> <span className="hidden sm:inline">Public</span></>
                          : <><Lock className="size-2.5 md:size-3" /> <span className="hidden sm:inline">Private</span></>}
                      </span>
                    )}
                  </div>
                </Link>

                {/* Info */}
                <div className="p-2.5 md:p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-xs sm:text-sm md:text-lg mb-1 md:mb-2 line-clamp-2">{r.title}</h3>

                  <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-muted-foreground border-t border-border pt-3 w-full">
                    <MapPin className="size-3 text-primary shrink-0" />
                    <span className="truncate">{r.creator}</span>
                  </div>

                  <div className="flex items-center justify-between mt-1.5 md:mt-3 gap-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="size-5 md:size-7 shrink-0 rounded-full bg-secondary grid place-items-center text-[10px] md:text-xs font-bold">
                        {r.creator[0]?.toUpperCase() ?? "?"}
                      </div>
                      <span className="text-[10px] md:text-xs text-muted-foreground truncate">{r.creator}</span>
                    </div>

                    {tab === "global" ? (
                      <button
                        onClick={() => handleToggleStar(r)}
                        className={`inline-flex items-center gap-0.5 shrink-0 text-[10px] md:text-xs transition-colors ${
                          starredIds.has(r.id)
                            ? "text-primary"
                            : "text-muted-foreground hover:text-primary"
                        }`}
                      >
                        <Star
                          className={`size-3 md:size-3.5 ${starredIds.has(r.id) ? "fill-primary text-primary" : ""}`}
                        />
                        {r.stars}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 shrink-0 text-[10px] md:text-xs text-muted-foreground">
                        <Star className="size-3 md:size-3.5 fill-primary text-primary" /> {r.stars}
                      </span>
                    )}
                  </div>

                  {tab === "mine" && (
                    <div className="mt-2 md:mt-4 pt-2 md:pt-3 border-t border-border flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <Switch
                          checked={r.visibility === 1}
                          onCheckedChange={() => handleTogglePublish(r)}
                          className="scale-75 md:scale-100 origin-left"
                        />
                        <span className="text-[10px] md:text-xs text-muted-foreground">
                          {r.visibility === 1 ? "Public" : "Private"}
                        </span>
                      </div>
                      <Link
                        to="/chat/$sessionId"
                        params={{ sessionId: r.session_id }}
                        className="inline-flex items-center gap-0.5 text-[10px] md:text-xs font-medium text-primary hover:underline"
                      >
                        <Pencil className="size-2.5 md:size-3" />
                        <span className="hidden sm:inline">Edit</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
