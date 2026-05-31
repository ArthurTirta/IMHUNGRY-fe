import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, MessageSquare, Sparkles, ArrowUpDown, Loader2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen } from "lucide-react";
import { toast } from "sonner";
import heroImg from "@/assets/history-hero.jpg";
import { getChatHistory, getCurrentUserId, type HistoryItem } from "@/lib/api";
import { format, parseISO } from "date-fns";
import { id as idLocale } from "date-fns/locale";

export const Route = createFileRoute("/history")({
  component: HistoryPage,
  head: () => ({ meta: [{ title: "Chat History — IMHUNGRY" }] }),
});

function formatDate(iso: string) {
  try {
    return format(parseISO(iso), "d MMM yyyy, HH:mm", { locale: idLocale });
  } catch {
    return iso;
  }
}

function HistoryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "az">("newest");
  const [sessions, setSessions] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = getCurrentUserId();

  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    getChatHistory()
      .then(setSessions)
      .catch((err) => toast.error("Gagal memuat history: " + err.message))
      .finally(() => setLoading(false));
  }, [userId]);

  const visible = useMemo(() => {
    const f = sessions.filter((s) =>
      (s.title ?? "").toLowerCase().includes(q.toLowerCase()),
    );
    if (sort === "az") return [...f].sort((a, b) => (a.title ?? "").localeCompare(b.title ?? ""));
    if (sort === "oldest") return [...f].sort((a, b) => a.created_at.localeCompare(b.created_at));
    return [...f].sort((a, b) => b.created_at.localeCompare(a.created_at));
  }, [q, sort, sessions]);

  return (
    <AppShell>
      <div className="px-4 py-6 md:px-8 md:py-8">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-xl md:rounded-2xl border border-border bg-card mb-6 md:mb-8">
          <img
            src={heroImg}
            alt="Open recipe book with floating spices"
            width={1280}
            height={512}
            className="w-full h-28 sm:h-40 md:h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-6 md:px-10">
            <p className="text-[10px] md:text-xs uppercase tracking-wider text-primary font-semibold">Your Kitchen Journal</p>
            <h2 className="text-base sm:text-2xl md:text-3xl font-bold mt-0.5 md:mt-1 max-w-md line-clamp-2">Every chat is a recipe in the making.</h2>
          </div>
        </div>

        {/* Header + search */}
        <div className="flex flex-wrap items-start justify-between gap-3 md:gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Chat History</h1>
            <p className="text-sm md:text-base text-muted-foreground mt-1">Pick up where your culinary imagination left off.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-80">
              <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari session..."
                className="pl-11 h-10 md:h-12 rounded-full bg-card"
              />
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
              <SelectTrigger className="h-10 md:h-12 rounded-full bg-card sm:w-44">
                <ArrowUpDown className="size-4 mr-1 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="oldest">Terlama</SelectItem>
                <SelectItem value="az">Nama (A–Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-2 md:gap-3 mb-6 md:mb-8">
          <Button asChild size="sm" className="h-9 md:h-12 rounded-full text-xs md:text-base">
            <Link to="/chat/$sessionId" params={{ sessionId: "new" }}>
              <Plus className="size-4" /> Mulai Masak
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="h-9 md:h-12 rounded-full text-xs md:text-base border-primary text-primary hover:bg-primary/5">
            <Link to="/library" search={{ tab: "mine" }}>
              <BookOpen className="size-4" /> Resep Saya
            </Link>
          </Button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-16">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {/* Empty state */}
        {!loading && visible.length === 0 && (
          <div className="text-center text-muted-foreground py-16 bg-card rounded-2xl border border-border">
            {q ? `Tidak ada sesi yang cocok dengan "${q}".` : "Belum ada chat. Mulai percakapan pertamamu!"}
          </div>
        )}

        {/* Grid */}
        {!loading && visible.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4 md:gap-5">
            {visible.map((s) => (
              <div
                key={s.session_id}
                className="bg-card rounded-xl md:rounded-2xl overflow-hidden border border-border shadow-(--shadow-soft) hover:shadow-(--shadow-elevated) transition-shadow flex flex-col"
              >
                <div className="aspect-square sm:aspect-auto sm:h-28 md:h-28 bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center">
                  <Sparkles className="size-5 md:size-8 text-primary/60" />
                </div>
                <div className="p-2.5 md:p-5 flex flex-col flex-1">
                  <p className="text-[10px] md:text-xs text-muted-foreground line-clamp-1">{formatDate(s.created_at)}</p>
                  <h3 className="text-xs sm:text-sm md:text-lg font-bold mt-0.5 md:mt-1 mb-2 md:mb-4 line-clamp-2 flex-1">
                    {s.title ?? "Chat tanpa judul"}
                  </h3>
                  <Button asChild variant="outline" size="sm" className="w-full rounded-full h-8 md:h-10 text-xs md:text-sm border-primary text-primary hover:bg-primary/5">
                    <Link to="/chat/$sessionId" params={{ sessionId: s.session_id }}>
                      <MessageSquare className="size-3 md:size-4" /> Chat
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
