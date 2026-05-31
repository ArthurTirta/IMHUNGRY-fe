import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Star, PlayCircle, Search, ArrowUpDown, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
  getStarredLibrary, toggleStar, getCurrentUserId, type LibraryItem,
} from "@/lib/api";

export const Route = createFileRoute("/favorites")({
  component: FavoritesPage,
  head: () => ({ meta: [{ title: "My Favorites — IMHUNGRY" }] }),
});

function ytThumb(videoId: string) {
  return videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=70";
}

function FavoritesPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"stars" | "az">("stars");
  const [recipes, setRecipes] = useState<LibraryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = getCurrentUserId();

  useEffect(() => {
    if (!userId) {
      setRecipes([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    getStarredLibrary()
      .then(setRecipes)
      .catch((e) => toast.error("Gagal memuat favorites: " + e.message))
      .finally(() => setLoading(false));
  }, [userId]);

  const handleUnstar = async (r: LibraryItem) => {
    try {
      await toggleStar(r.id);
      setRecipes((prev) => prev.filter((item) => item.id !== r.id));
      toast.success(`"${r.title}" dihapus dari favorites`);
    } catch (e: unknown) {
      toast.error("Gagal menghapus bintang: " + (e instanceof Error ? e.message : String(e)));
    }
  };

  const visible = useMemo(() => {
    const f = recipes.filter(
      (r) =>
        r.title.toLowerCase().includes(q.toLowerCase()) ||
        r.creator.toLowerCase().includes(q.toLowerCase()),
    );
    const arr = [...f];
    if (sort === "stars") arr.sort((a, b) => b.stars - a.stars);
    if (sort === "az") arr.sort((a, b) => a.title.localeCompare(b.title));
    return arr;
  }, [q, sort, recipes]);

  return (
    <AppShell>
      <div className="px-4 py-6 md:px-8 md:py-8">
        <h1 className="text-2xl md:text-3xl font-bold">My Favorites</h1>
        <p className="text-muted-foreground mt-1">
          Resep global yang kamu beri bintang di Book Recipe.
        </p>

        <div className="flex flex-wrap gap-3 mt-6 mb-8">
          <div className="relative flex-1 min-w-64">
            <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or chef..."
              className="pl-11 h-11 rounded-full bg-card"
            />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
            <SelectTrigger className="h-11 rounded-full bg-card w-44">
              <ArrowUpDown className="size-4 mr-1 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="stars">Most stars</SelectItem>
              <SelectItem value="az">Name (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {!loading && visible.length === 0 && (
          <div className="text-center text-muted-foreground py-16 bg-card rounded-2xl border border-border">
            {q
              ? `Tidak ada favorites yang cocok dengan "${q}".`
              : "Belum ada resep favorit. Beri bintang di Global Recipe!"}
          </div>
        )}

        {!loading && visible.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-5">
            {visible.map((r) => (
              <div
                key={r.id}
                className="bg-card rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-(--shadow-soft) flex flex-col"
              >
                <Link to="/cook/$tutorialId" params={{ tutorialId: r.id }} className="block">
                  <div className="relative aspect-square sm:aspect-4/3 overflow-hidden">
                    <img
                      src={ytThumb(r.video_id)}
                      alt={r.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={(e) => { e.preventDefault(); handleUnstar(r); }}
                      className="absolute top-1.5 right-1.5 md:top-3 md:right-3 size-6 md:size-8 grid place-items-center rounded-full bg-background/90 backdrop-blur hover:bg-background"
                      aria-label="Remove from favorites"
                    >
                      <Star className="size-3 md:size-4 fill-primary text-primary" />
                    </button>
                  </div>
                </Link>
                <div className="p-2.5 md:p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-xs sm:text-sm md:text-lg leading-tight line-clamp-2">{r.title}</h3>
                  <p className="text-[10px] md:text-sm text-muted-foreground mt-0.5 md:mt-1 truncate">By {r.creator}</p>
                  <div className="flex items-center gap-1.5 mt-1.5 md:mt-3 text-[10px] md:text-xs">
                    <span className="inline-flex items-center gap-0.5 font-bold text-primary">
                      <Star className="size-3 md:size-3.5 fill-current" /> {r.stars}
                    </span>
                  </div>
                  <Button asChild size="sm" className="w-full mt-2 md:mt-4 rounded-full h-8 md:h-10 text-xs md:text-sm">
                    <Link to="/cook/$tutorialId" params={{ tutorialId: r.id }}>
                      <PlayCircle className="size-3 md:size-4" /> Cook
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
