import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { YouTubePlayer, type YouTubePlayerHandle } from "@/components/YouTubePlayer";
import { ToolBoxList } from "@/components/ToolBox";
import {
  Bookmark, Check, Clock, ChefHat, DollarSign, ArrowLeft,
  MessageCircleQuestion, Loader2, Play, Radio,
  ChevronDown, ChevronUp, UtensilsCrossed, ShoppingBasket,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { getRecipe, isLoggedIn, type RecipeData, type RecipeStep } from "@/lib/api";

export const Route = createFileRoute("/cook/$tutorialId")({
  component: CookMode,
  head: () => ({ meta: [{ title: "Cook Mode — IMHUNGRY" }] }),
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fmt(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

function fmtRp(n: number) {
  return "Rp " + new Intl.NumberFormat("id-ID").format(n);
}

/**
 * Cari index step yang sesuai dengan waktu video saat ini.
 * Ambil step terakhir yang timestampnya ≤ currentTime.
 */
function getStepForTime(steps: RecipeStep[], time: number): number {
  let idx = 0;
  for (let i = 0; i < steps.length; i++) {
    if (steps[i].timestamp <= time) idx = i;
    else break;
  }
  return idx;
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

function CookMode() {
  const { tutorialId } = Route.useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState<RecipeData | null>(null);
  const [videoId, setVideoId] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [title, setTitle] = useState("Loading…");
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoFollow, setAutoFollow] = useState(true);

  // Track whether the step change came from user click (to avoid double-seek)
  const userSeekedRef = useRef(false);

  const playerRef = useRef<YouTubePlayerHandle>(null);
  // Each step card ref, used for scrolling inside the steps panel
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  // The steps scroll container
  const stepsPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      toast.error("Silakan login untuk melihat resep");
      navigate({ to: "/login" });
      return;
    }

    setLoading(true);
    setRecipe(null);
    setVideoId("");

    getRecipe(tutorialId)
      .then((data) => {
        const vid = data.video_id || data.recipe?.video_id || "";
        const raw = data.recipe ?? {};
        setRecipe({
          estimated_budget: raw.estimated_budget ?? 0,
          video_id: vid,
          tutorial: raw.tutorial ?? { ingredients: [], tools: [], steps: [] },
        });
        setVideoId(vid);
        setSessionId(data.session_id);
        setTitle(data.title);
      })
      .catch((err) => toast.error("Gagal memuat resep: " + err.message))
      .finally(() => setLoading(false));
  }, [tutorialId, navigate]);

  const steps = recipe?.tutorial?.steps ?? [];
  const ingredients = recipe?.tutorial?.ingredients ?? [];
  const tools = recipe?.tutorial?.tools ?? [];
  const estimatedBudget = recipe?.estimated_budget ?? 0;
  const [showBahan, setShowBahan] = useState(false);

  // -------------------------------------------------------------------------
  // Scroll active step into view (inside the steps panel, not the whole page)
  // -------------------------------------------------------------------------
  const scrollStepIntoView = useCallback((index: number) => {
    const el = stepRefs.current[index];
    const panel = stepsPanelRef.current;
    if (!el || !panel) return;
    const elTop = el.offsetTop - panel.offsetTop;
    const center = elTop - panel.clientHeight / 2 + el.clientHeight / 2;
    panel.scrollTo({ top: center, behavior: "smooth" });
  }, []);

  // -------------------------------------------------------------------------
  // User clicks a step → seek video + scroll
  // -------------------------------------------------------------------------
  const selectStep = useCallback(
    (index: number) => {
      if (index < 0 || index >= steps.length) return;
      userSeekedRef.current = true;
      setCurrentStep(index);
      const step = steps[index];
      if (step) playerRef.current?.seekTo(step.timestamp);
      scrollStepIntoView(index);
    },
    [steps, scrollStepIntoView],
  );

  // -------------------------------------------------------------------------
  // Seek to step 0 once player is ready
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!playerReady || steps.length === 0) return;
    playerRef.current?.seekTo(steps[0].timestamp);
  }, [playerReady, steps]);

  // -------------------------------------------------------------------------
  // Auto-follow: poll getCurrentTime every 600ms while playing
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (!playerReady || !isPlaying || !autoFollow || steps.length === 0) return;

    const id = setInterval(() => {
      const t = playerRef.current?.getCurrentTime() ?? 0;
      const idx = getStepForTime(steps, t);
      setCurrentStep((prev) => {
        if (idx !== prev) {
          scrollStepIntoView(idx);
          return idx;
        }
        return prev;
      });
    }, 600);

    return () => clearInterval(id);
  }, [playerReady, isPlaying, autoFollow, steps, scrollStepIntoView]);

  const handlePlayerReady = useCallback(() => setPlayerReady(true), []);
  const handleStateChange = useCallback((state: number) => {
    // YT.PlayerState.PLAYING = 1
    setIsPlaying(state === 1);
  }, []);

  const chatLinkProps = sessionId
    ? { to: "/chat/$sessionId" as const, params: { sessionId } }
    : null;

  const libraryLink = { to: "/library" as const, search: { tab: "global" as const } };
  const newChatLink = { to: "/chat/$sessionId" as const, params: { sessionId: "new" } };

  const cookBody = (
    <div className="flex flex-col overflow-hidden h-[calc(100vh-3.5rem)] md:h-screen bg-background">

      {/* ------------------------------------------------------------------ */}
      {/* Main content — 2 pane desktop, stacked mobile                       */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex-1 overflow-hidden flex flex-col lg:grid lg:grid-cols-[1.4fr_1fr]">

        {/* ---- Left pane: video + recipe info (scrollable on mobile) ------- */}
        <div className="overflow-y-auto px-4 py-5 lg:px-6 lg:py-6 space-y-4 border-b lg:border-b-0 lg:border-r border-border">

          {/* Video */}
          <div className="relative rounded-2xl overflow-hidden bg-foreground aspect-video shadow-[var(--shadow-elevated)]">
            {videoId ? (
              <YouTubePlayer
                ref={playerRef}
                videoId={videoId}
                onReady={handlePlayerReady}
                onStateChange={handleStateChange}
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80"
                alt="Chef cooking"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            {/* Step progress bar */}
            {steps.length > 0 && (
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-foreground/30 pointer-events-none">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
              </div>
            )}
          </div>

          {/* Sync indicator */}
          {steps[currentStep] && videoId && (
            <p className="text-xs text-muted-foreground flex items-center gap-1.5">
              <Play className="size-3 text-primary shrink-0" />
              <span>
                Langkah <strong className="text-foreground">{currentStep + 1}</strong> —{" "}
                <span className="font-mono">{fmt(steps[currentStep].timestamp)}</span>
              </span>
              {isPlaying && autoFollow && (
                <span className="ml-auto flex items-center gap-1 text-green-600 font-medium">
                  <Radio className="size-3 animate-pulse" /> Live
                </span>
              )}
            </p>
          )}

          {/* Recipe info card */}
          <div className="bg-card rounded-2xl p-5 border border-border shadow-[var(--shadow-soft)]">
            {loading ? (
              <div className="flex items-center gap-3 text-muted-foreground">
                <Loader2 className="size-5 animate-spin" /> Memuat resep…
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h1 className="text-xl font-bold leading-tight truncate">{title}</h1>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {steps.length} langkah — panduan interaktif
                    </p>
                  </div>
                  <button className="size-9 shrink-0 grid place-items-center rounded-full border border-primary text-primary hover:bg-primary/5">
                    <Bookmark className="size-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    { icon: Clock, label: `${steps.length} langkah` },
                    { icon: ChefHat, label: "AI Recipe" },
                    { icon: DollarSign, label: fmtRp(estimatedBudget), warm: true },
                  ].map((c) => (
                    <span
                      key={c.label}
                      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-border ${c.warm ? "text-primary bg-primary/5" : "text-foreground/70"}`}
                    >
                      <c.icon className="size-3" /> {c.label}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Bahan & Alat — collapsible */}
          {!loading && (ingredients.length > 0 || tools.length > 0) && (
            <div className="bg-card rounded-2xl border border-border shadow-[var(--shadow-soft)] overflow-hidden">
              <button
                onClick={() => setShowBahan((v) => !v)}
                className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold hover:bg-secondary/40 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <ShoppingBasket className="size-4 text-primary" />
                  Bahan & Alat
                  <span className="text-xs font-normal text-muted-foreground">
                    ({ingredients.length} bahan{tools.length > 0 ? `, ${tools.length} alat` : ""})
                  </span>
                </span>
                {showBahan
                  ? <ChevronUp className="size-4 text-muted-foreground" />
                  : <ChevronDown className="size-4 text-muted-foreground" />}
              </button>

              {showBahan && (
                <div className="px-5 pb-5 space-y-4 border-t border-border pt-4">
                  {/* Bahan */}
                  {ingredients.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1.5">
                        <ShoppingBasket className="size-3" /> Bahan-Bahan
                      </h3>
                      <ul className="space-y-1.5">
                        {ingredients.map((ing) => (
                          <li key={ing.name} className="flex justify-between items-start text-sm gap-3">
                            <span className="text-foreground">{ing.name}</span>
                            <span className="text-muted-foreground whitespace-nowrap shrink-0">
                              {ing.amount}
                              {ing.price > 0 && (
                                <span className="ml-1 text-primary">
                                  · Rp {new Intl.NumberFormat("id-ID").format(ing.price)}
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {/* Alat */}
                  {tools.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2 flex items-center gap-1.5">
                        <UtensilsCrossed className="size-3" /> Alat Masak
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {tools.map((t) => (
                          <span key={t.name} className="text-xs bg-secondary px-2.5 py-1 rounded-md border border-border">
                            {t.name}
                            {t.amount && t.amount !== "1" && (
                              <span className="text-muted-foreground ml-1">×{t.amount}</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* Total budget */}
                  {estimatedBudget > 0 && (
                    <p className="text-xs text-muted-foreground border-t border-border pt-3 flex justify-between">
                      <span>Estimasi total</span>
                      <span className="text-primary font-semibold">
                        Rp {new Intl.NumberFormat("id-ID").format(estimatedBudget)}
                      </span>
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Back / Ask buttons — kembali ke chat session resep ini */}
          <div className="flex justify-between items-center gap-3">
            {chatLinkProps ? (
              <Button asChild size="sm" className="rounded-full px-5">
                <Link {...chatLinkProps}><ArrowLeft className="size-4" /> Back</Link>
              </Button>
            ) : (
              <Button asChild size="sm" variant="outline" className="rounded-full px-5">
                <Link {...libraryLink}><ArrowLeft className="size-4" /> Recipes</Link>
              </Button>
            )}
            {chatLinkProps ? (
              <Button asChild size="sm" variant="secondary" className="rounded-full px-5 bg-foreground text-background hover:bg-foreground/90">
                <Link {...chatLinkProps}><MessageCircleQuestion className="size-4" /> Ask AI Chef</Link>
              </Button>
            ) : (
              <Button asChild size="sm" variant="secondary" className="rounded-full px-5 bg-foreground text-background hover:bg-foreground/90">
                <Link {...newChatLink}><MessageCircleQuestion className="size-4" /> Ask AI Chef</Link>
              </Button>
            )}
          </div>
        </div>

        {/* ---- Right pane: steps (fixed height, internally scrollable) ----- */}
        <div className="flex flex-col min-h-0 h-[55vh] lg:h-auto">

          {/* Steps header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background shrink-0">
            <h2 className="font-bold text-base">
              Langkah Interaktif
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                {steps.length > 0 ? `${currentStep + 1} / ${steps.length}` : ""}
              </span>
            </h2>
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer select-none">
              <span className={autoFollow ? "text-green-600 font-medium" : "text-muted-foreground"}>
                Auto-follow
              </span>
              <Switch
                checked={autoFollow}
                onCheckedChange={setAutoFollow}
              />
            </label>
          </div>

          {/* Steps scroll container */}
          <div ref={stepsPanelRef} className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
            {loading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="size-8 animate-spin text-muted-foreground" />
              </div>
            ) : steps.length === 0 ? (
              <div className="text-center text-muted-foreground py-12 bg-card rounded-2xl border border-border text-sm">
                Tidak ada langkah ditemukan.
              </div>
            ) : (
              steps.map((s, i) => {
                const done = i < currentStep;
                const current = i === currentStep;
                return (
                  <div
                    key={i}
                    ref={(el) => { stepRefs.current[i] = el; }}
                    onClick={() => selectStep(i)}
                    className={`bg-card rounded-2xl p-4 border cursor-pointer transition-all
                      ${current
                        ? "border-l-[3px] border-l-primary border-border ring-1 ring-primary/20"
                        : "border-border hover:border-border/80"
                      }
                      shadow-[var(--shadow-soft)]`}
                  >
                    <div className="flex gap-3">
                      {/* Bubble */}
                      <div
                        className={`size-7 rounded-full grid place-items-center text-xs font-bold shrink-0 mt-0.5
                          ${done
                            ? "bg-green-100 text-green-700"
                            : current
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-foreground/60"
                          }`}
                      >
                        {done ? <Check className="size-3.5" /> : i + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className={`text-sm font-semibold ${done ? "line-through text-muted-foreground" : ""}`}>
                            Langkah {i + 1}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[11px] font-mono text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                              {fmt(s.timestamp)}
                            </span>
                            {current && (
                              <span className="text-[11px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium">
                                ▶ Aktif
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Instruction */}
                        <p className={`text-sm leading-relaxed ${done ? "text-muted-foreground/70" : "text-muted-foreground"}`}>
                          {s.instruction}
                        </p>

                        {/* Tool boxes — only fully interactive on active step */}
                        {s.tools.length > 0 && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className={current ? "" : "pointer-events-none opacity-50"}
                          >
                            <ToolBoxList tools={s.tools} />
                          </div>
                        )}

                        {/* Navigation buttons */}
                        {current && (
                          <div className="flex gap-2 mt-3 flex-wrap">
                            {i > 0 && (
                              <Button
                                variant="secondary"
                                size="sm"
                                className="rounded-full text-xs h-8"
                                onClick={(e) => { e.stopPropagation(); selectStep(i - 1); }}
                              >
                                ← Sebelumnya
                              </Button>
                            )}
                            {i < steps.length - 1 && (
                              <Button
                                size="sm"
                                className="rounded-full text-xs h-8"
                                onClick={(e) => { e.stopPropagation(); selectStep(i + 1); }}
                              >
                                Selanjutnya →
                              </Button>
                            )}
                            {i === steps.length - 1 && (
                              chatLinkProps ? (
                                <Button
                                  asChild
                                  size="sm"
                                  className="rounded-full text-xs h-8 bg-green-600 hover:bg-green-700"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Link {...chatLinkProps}>
                                    <Check className="size-3" /> Selesai! 🎉
                                  </Link>
                                </Button>
                              ) : (
                                <Button
                                  asChild
                                  size="sm"
                                  className="rounded-full text-xs h-8 bg-green-600 hover:bg-green-700"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Link {...libraryLink}>
                                    <Check className="size-3" /> Selesai! 🎉
                                  </Link>
                                </Button>
                              )
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return <AppShell>{cookBody}</AppShell>;
}
