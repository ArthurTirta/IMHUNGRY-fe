import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Paperclip, Mic, Send, MoreVertical, Sparkles, CheckCircle2, ChefHat,
  UtensilsCrossed, ListChecks, ArrowRight, Loader2, ExternalLink,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  sendMessage, getSessionDetail,
  type MessageEntry, type RecipeData, type SearchSource,
} from "@/lib/api";

export const Route = createFileRoute("/chat/$sessionId")({
  component: ChatSession,
  head: () => ({ meta: [{ title: "AI Kitchen Chat — IMHUNGRY" }] }),
});

type Tab = "recipe" | "ingredients" | "requirement";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function fmt(n: number) {
  return new Intl.NumberFormat("id-ID").format(n);
}

function ytThumb(videoId: string) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

function sourceLabel(source: SearchSource) {
  const title = source.title?.trim();
  if (title) return title;
  try {
    return new URL(source.uri).hostname.replace(/^www\./, "");
  } catch {
    return source.uri;
  }
}

function sourceHost(uri: string) {
  try {
    return new URL(uri).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

// ---------------------------------------------------------------------------
// Recipe card (shown inside chat bubble)
// ---------------------------------------------------------------------------

function RecipeCard({
  recipe,
  onCook,
}: {
  recipe: RecipeData;
  onCook: () => void;
}) {
  const { tutorial, estimated_budget, video_id } = recipe;
  return (
    <div className="bg-card rounded-2xl rounded-tl-sm border border-border max-w-2xl overflow-hidden shadow-[var(--shadow-soft)]">
      <div className="relative mt-0 rounded-none overflow-hidden">
        <img
          src={ytThumb(video_id)}
          alt="recipe"
          className="w-full h-52 object-cover"
        />
        <span className="absolute bottom-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-md">
          Rp {fmt(estimated_budget)}
        </span>
        <a
          href={`https://youtube.com/watch?v=${video_id}`}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 right-3 bg-foreground/90 text-background text-xs px-2.5 py-1 rounded-md hover:bg-foreground transition-colors"
        >
          ▶ YouTube
        </a>
      </div>
      <div className="p-5">
        <div className="grid md:grid-cols-2 gap-6 mt-2">
          <div>
            <h4 className="text-primary font-semibold text-sm mb-2 flex items-center gap-2">
              🛒 BAHAN-BAHAN
            </h4>
            <ul className="space-y-1.5 text-sm">
              {tutorial.ingredients.map((ing) => (
                <li key={ing.name} className="flex gap-2">
                  <CheckCircle2 className="size-4 text-[oklch(0.6_0.14_160)] shrink-0 mt-0.5" />
                  <span>
                    {ing.name} — {ing.amount}
                    <span className="text-muted-foreground ml-1">
                      (Rp {fmt(ing.price)})
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            {tutorial.tools.length > 0 && (
              <>
                <h4 className="text-primary font-semibold text-sm mt-4 mb-2">
                  ALAT MASAK
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {tutorial.tools.map((t) => (
                    <span key={t.name} className="text-xs bg-secondary px-2.5 py-1 rounded-md">
                      {t.name}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          <div className="bg-secondary/60 rounded-xl p-4">
            <h4 className="font-semibold text-sm mb-3">LANGKAH-LANGKAH</h4>
            <ol className="space-y-2.5 text-sm">
              {tutorial.steps.slice(0, 4).map((s, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-primary font-bold shrink-0">{i + 1}</span>
                  <span className="text-foreground/80">{s.instruction}</span>
                </li>
              ))}
              {tutorial.steps.length > 4 && (
                <li className="text-xs text-muted-foreground italic">
                  + {tutorial.steps.length - 4} langkah lagi…
                </li>
              )}
            </ol>
            <Button size="sm" className="w-full mt-4 rounded-full" onClick={onCook}>
              Mulai Masak <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Message bubble
// ---------------------------------------------------------------------------

function MessageBubble({
  msg,
  pending,
  onCook,
}: {
  msg: MessageEntry;
  pending?: boolean;
  onCook: (recipeId: string) => void;
}) {
  return (
    <div className="space-y-3">
      {/* User message */}
      <div className="flex justify-end">
        <div className="bg-secondary rounded-2xl rounded-tr-sm px-5 py-3 max-w-xl text-sm">
          {msg.question}
        </div>
      </div>
      {/* AI message */}
      <div className="flex gap-3">
        <div className="size-9 shrink-0 rounded-full bg-[oklch(0.55_0.2_290)] grid place-items-center text-white">
          <Sparkles className="size-4" />
        </div>
        <div className="space-y-3 max-w-2xl w-full">
          <div className="bg-card rounded-2xl rounded-tl-sm border border-border px-5 py-3 text-sm shadow-[var(--shadow-soft)]">
            {pending ? (
              <span className="text-muted-foreground flex items-center gap-2">
                <Loader2 className="size-4 animate-spin shrink-0" />
                Sedang memasak resep…
              </span>
            ) : (
              msg.answer
            )}
          </div>
          {!pending && msg.sources && msg.sources.length > 0 && (
            <div className="bg-card rounded-2xl rounded-tl-sm border border-border px-4 py-3 shadow-[var(--shadow-soft)]">
              <p className="text-xs font-semibold text-muted-foreground mb-2">
                Sumber
              </p>
              <ul className="space-y-1.5">
                {msg.sources.map((source) => {
                  const host = sourceHost(source.uri);
                  const label = sourceLabel(source);
                  return (
                    <li key={source.uri}>
                      <a
                        href={source.uri}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-2 text-sm text-primary hover:underline"
                      >
                        <ExternalLink className="size-3.5 shrink-0 mt-0.5" />
                        <span className="min-w-0">
                          <span className="block truncate">{label}</span>
                          {host && host !== label && (
                            <span className="block text-xs text-muted-foreground truncate group-hover:text-primary/70">
                              {host}
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {!pending && msg.recipe && (
            <RecipeCard
              recipe={msg.recipe}
              onCook={() => msg.recipe_id && onCook(msg.recipe_id)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Cook tab — ingredients + tools
// ---------------------------------------------------------------------------

function CookTab({ recipe }: { recipe: RecipeData }) {
  const { tutorial, estimated_budget } = recipe;
  return (
    <div className="flex-1 overflow-y-auto px-6 py-8 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ChefHat className="size-5 text-primary" /> Bahan-Bahan
        </h2>
        <p className="text-sm text-muted-foreground mb-5">
          Estimasi budget: Rp {fmt(estimated_budget)}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tutorial.ingredients.map((ing) => (
            <div key={ing.name} className="bg-card rounded-2xl border border-border overflow-hidden shadow-[var(--shadow-soft)]">
              <div className="p-4">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-semibold text-sm">{ing.name}</h3>
                  <span className="text-primary font-bold text-sm whitespace-nowrap">
                    Rp {fmt(ing.price)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Qty: {ing.amount}</p>
              </div>
            </div>
          ))}
        </div>
        {tutorial.tools.length > 0 && (
          <>
            <h2 className="text-2xl font-bold mt-10 flex items-center gap-2">
              <UtensilsCrossed className="size-5 text-primary" /> Alat Masak
            </h2>
            <p className="text-sm text-muted-foreground mb-5">Pastikan sudah bersih dan siap.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {tutorial.tools.map((t) => (
                <div key={t.name} className="bg-card rounded-2xl border border-border overflow-hidden shadow-[var(--shadow-soft)]">
                  <div className="p-4 text-sm font-medium text-center">{t.name}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Requirement tab
// ---------------------------------------------------------------------------

const BASE_CHECKLIST = [
  "Semua bahan sudah disiapkan dan ditimbang.",
  "Alat masak sudah bersih dan dalam jangkauan.",
  "Area dapur dan kompor sudah siap.",
  "Baca semua langkah sekali sebelum mulai memasak.",
];

function RequirementTab({
  recipe,
  recipeId,
}: {
  recipe: RecipeData;
  recipeId: string;
}) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-8 bg-secondary/30">
      <div className="max-w-2xl mx-auto bg-card rounded-2xl border border-border p-6 shadow-[var(--shadow-soft)]">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ListChecks className="size-5 text-primary" /> Pre-Cook Checklist
        </h2>
        <p className="text-sm text-muted-foreground mt-1 mb-5">
          Centang semua sebelum masuk Cook Mode.
        </p>
        <ul className="space-y-3">
          {[
            ...BASE_CHECKLIST,
            ...recipe.tutorial.ingredients.slice(0, 3).map(
              (i) => `Pastikan punya ${i.name} (${i.amount})`,
            ),
          ].map((c, i) => (
            <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 border border-border">
              <input type="checkbox" className="size-5 mt-0.5 accent-[var(--primary)]" defaultChecked={i < 2} />
              <span className="text-sm">{c}</span>
            </li>
          ))}
        </ul>
        <Button asChild size="lg" className="w-full mt-6 rounded-full h-12 text-base">
          <Link to="/cook/$tutorialId" params={{ tutorialId: recipeId }}>
            Lanjut ke Cook Mode <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

type DisplayMessage = MessageEntry & { pending?: boolean };

function ChatSession() {
  const { sessionId } = Route.useParams();
  const navigate = useNavigate();

  const isNew = sessionId === "new";

  const [tab, setTab] = useState<Tab>("recipe");
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [activeRecipe, setActiveRecipe] = useState<{
    id: string;
    data: RecipeData;
  } | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(!isNew);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(
    isNew ? null : sessionId,
  );
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load existing session
  useEffect(() => {
    if (isNew) return;
    getSessionDetail(sessionId)
      .then((data) => {
        setMessages(data.messages);
        // Activate the last recipe found in the session
        const lastWithRecipe = [...data.messages].reverse().find((m) => m.recipe && m.recipe_id);
        if (lastWithRecipe?.recipe && lastWithRecipe.recipe_id) {
          setActiveRecipe({ id: lastWithRecipe.recipe_id, data: lastWithRecipe.recipe });
        }
      })
      .catch((err) => {
        toast.error("Gagal memuat sesi: " + err.message);
      })
      .finally(() => setLoading(false));
  }, [sessionId, isNew]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend() {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setSending(true);

    // Optimistic: tampilkan pertanyaan + loading AI segera
    setMessages((prev) => [
      ...prev,
      { question: text, answer: "", recipe_id: null, recipe: null, sources: null, pending: true },
    ]);

    try {
      const res = await sendMessage(text, currentSessionId ?? undefined);
      if (isNew || !currentSessionId) {
        setCurrentSessionId(res.session_id);
        navigate({
          to: "/chat/$sessionId",
          params: { sessionId: res.session_id },
          replace: true,
        });
      }
      const newMsg = res.messages[0];
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { ...newMsg, pending: false };
        return updated;
      });
      if (newMsg.recipe && newMsg.recipe_id) {
        setActiveRecipe({ id: newMsg.recipe_id, data: newMsg.recipe });
      }
    } catch (err) {
      setMessages((prev) => prev.slice(0, -1));
      toast.error(err instanceof Error ? err.message : "Gagal mengirim pesan");
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleCookClick(recipeId: string) {
    const msg = messages.find((m) => m.recipe_id === recipeId);
    if (msg?.recipe) {
      setActiveRecipe({ id: recipeId, data: msg.recipe });
    }
    setTab("ingredients");
  }

  return (
    <AppShell>
      <div className="flex flex-col h-screen">
        {/* Tab bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-border bg-background">
          <div className="inline-flex bg-secondary rounded-full p-1">
            {([
              { id: "recipe", label: "Recipe", icon: Sparkles },
              { id: "ingredients", label: "Bahan & Alat", icon: ChefHat },
              { id: "requirement", label: "Persiapan", icon: ListChecks },
            ] as const).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                disabled={t.id !== "recipe" && !activeRecipe}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors
                  ${tab === t.id ? "bg-card text-foreground shadow-[var(--shadow-soft)]" : "text-muted-foreground"}
                  ${t.id !== "recipe" && !activeRecipe ? "opacity-40 cursor-not-allowed" : ""}
                `}
              >
                <t.icon className="size-3.5" /> {t.label}
              </button>
            ))}
          </div>
          <button className="size-9 grid place-items-center rounded-full hover:bg-secondary">
            <MoreVertical className="size-5 text-muted-foreground" />
          </button>
        </div>

        {/* Recipe tab */}
        {tab === "recipe" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-8 bg-secondary/30">
              <div className="max-w-3xl mx-auto space-y-8">
                {loading && (
                  <div className="flex justify-center py-16">
                    <Loader2 className="size-8 animate-spin text-muted-foreground" />
                  </div>
                )}
                {!loading && messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
                    <div className="size-16 rounded-full bg-primary/10 grid place-items-center">
                      <Sparkles className="size-7 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold">Mulai percakapan masak!</h2>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Tanyakan resep apa saja — AI akan membuatkan tutorial lengkap dari video YouTube.
                    </p>
                  </div>
                )}
                {messages.map((msg, i) => (
                  <MessageBubble
                    key={i}
                    msg={msg}
                    pending={msg.pending}
                    onCook={handleCookClick}
                  />
                ))}
                <div ref={bottomRef} />
              </div>
            </div>
            {/* Input */}
            <div className="border-t border-border bg-background px-6 py-4">
              <div className="max-w-3xl mx-auto">
                <div className="relative">
                  <Paperclip className="size-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Tanya resep, bahan pengganti, atau teknik memasak…"
                    className="pl-12 pr-24 h-14 rounded-full bg-card shadow-[var(--shadow-soft)]"
                    disabled={sending}
                  />
                  <button className="absolute right-14 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    <Mic className="size-5" />
                  </button>
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || sending}
                    className="absolute right-2 top-1/2 -translate-y-1/2 size-10 rounded-full bg-primary text-primary-foreground grid place-items-center disabled:opacity-50"
                  >
                    {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                  </button>
                </div>
                <p className="text-center text-xs text-muted-foreground mt-2">
                  AI dapat membuat kesalahan. Verifikasi langkah penting sebelum memasak.
                </p>
              </div>
            </div>
          </>
        )}

        {/* Bahan & Alat tab */}
        {tab === "ingredients" && activeRecipe && (
          <>
            <CookTab recipe={activeRecipe.data} />
            <div className="border-t border-border bg-background px-6 py-4">
              <div className="max-w-5xl mx-auto flex justify-end">
                <Button size="lg" className="rounded-full" onClick={() => setTab("requirement")}>
                  Persiapan <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </>
        )}

        {/* Requirement tab */}
        {tab === "requirement" && activeRecipe && (
          <RequirementTab recipe={activeRecipe.data} recipeId={activeRecipe.id} />
        )}
      </div>
    </AppShell>
  );
}
