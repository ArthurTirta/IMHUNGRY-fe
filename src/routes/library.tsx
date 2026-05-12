import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Star, ArrowUpDown, Globe, Lock, Pencil } from "lucide-react";
import { useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export const Route = createFileRoute("/library")({
  component: LibraryPage,
  head: () => ({ meta: [{ title: "Community Feed — IMHUNGRY" }] }),
});

// Recipes table (separated from chat sessions in the new contract).
// `mine` flags whether the current user owns the row.
const initialRecipes = [
  { id: "1", title: "Heritage Roast Chicken", img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=70", region: "Jakarta Selatan", price: 150000, author: "Marcus L.", stars: 320 },
  { id: "2", title: "Vibrant Summer Quinoa Salad", img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=70", region: "Bandung", price: 45000, author: "Sarah J.", stars: 450 },
  { id: "3", title: "Spicy Seblak Bandung", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70", region: "Bandung", price: 25000, author: "Dewi K.", stars: 612 },
  { id: "4", title: "Tonkotsu Ramen Bowl", img: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=800&q=70", region: "Jakarta Pusat", price: 85000, author: "Hiro T.", stars: 280 },
  { id: "5", title: "Pad Kra Pao Crispy Egg", img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=70", region: "Surabaya", price: 38000, author: "Srisuda K.", stars: 198 },
  { id: "6", title: "Tuscan Rigatoni Bake", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=70", region: "Bali", price: 120000, author: "Marco R.", stars: 502 },
].map((r) => ({ ...r, mine: false, published: true }));

const myInitialRecipes = [
  { id: "m1", title: "Mom's Chicken Soto", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=70", region: "Jawa Barat", price: 28000, author: "You", stars: 12, mine: true, published: true },
  { id: "m2", title: "Late-Night Nasi Goreng", img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=70", region: "Jawa Barat", price: 18000, author: "You", stars: 0, mine: true, published: false },
  { id: "m3", title: "Spicy Seblak Bandung", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70", region: "Jawa Barat", price: 25000, author: "You", stars: 4, mine: true, published: false },
];

const fmtPrice = (p: number) => `Rp ${p.toLocaleString("id-ID")}`;

type Tab = "global" | "mine";

function LibraryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"stars" | "price-asc" | "price-desc" | "az">("stars");
  const [tab, setTab] = useState<Tab>("global");
  const [myRecipes, setMyRecipes] = useState(myInitialRecipes);
  const togglePublish = (id: string) => {
    setMyRecipes((prev) => prev.map((r) => {
      if (r.id !== id) return r;
      const next = !r.published;
      toast.success(next ? `"${r.title}" is now public` : `"${r.title}" set to private`);
      return { ...r, published: next };
    }));
  };
  const source = tab === "global" ? initialRecipes : myRecipes;
  const visible = useMemo(() => {
    const f = source.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()) || r.region.toLowerCase().includes(q.toLowerCase()));
    const arr = [...f];
    if (sort === "stars") arr.sort((a, b) => b.stars - a.stars);
    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);
    if (sort === "az") arr.sort((a, b) => a.title.localeCompare(b.title));
    return arr;
  }, [q, sort, source]);
  return (
    <AppShell>
      <div className="px-8 py-8">
        <h1 className="text-3xl font-bold">Book Recipe</h1>
        <p className="text-muted-foreground mt-1">Browse the global feed or manage your private kitchen.</p>
        <div className="inline-flex bg-secondary rounded-full p-1 mt-5">
          {([
            { id: "global", label: "Global Recipe", icon: Globe },
            { id: "mine", label: "Mine Recipe", icon: Lock },
          ] as const).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${tab === t.id ? "bg-card text-foreground shadow-[var(--shadow-soft)]" : "text-muted-foreground"}`}
            >
              <t.icon className="size-3.5" /> {t.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-6">
          <div className="relative flex-1 min-w-64">
            <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or region..." className="pl-11 h-11 rounded-full bg-card" />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
            <SelectTrigger className="h-11 rounded-full bg-card w-52">
              <ArrowUpDown className="size-4 mr-1 text-muted-foreground" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="stars">Most stars</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
              <SelectItem value="az">Name (A–Z)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {visible.length === 0 && (
          <div className="text-center text-muted-foreground py-16 mt-8 bg-card rounded-2xl border border-border">No recipes match "{q}".</div>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {visible.map((r) => (
            <div key={r.id} className="group bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-shadow flex flex-col">
              <Link to="/cook/$tutorialId" params={{ tutorialId: r.id }} className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {tab === "mine" && (
                    <span className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${r.published ? "bg-[oklch(0.6_0.14_160)] text-white" : "bg-foreground/80 text-background"}`}>
                      {r.published ? <><Globe className="size-3" /> Public</> : <><Lock className="size-3" /> Private</>}
                    </span>
                  )}
                </div>
              </Link>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-2">{r.title}</h3>
                <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground border-t border-border pt-3 w-full">
                  <MapPin className="size-3 text-primary" /> {r.region} • <span className="text-primary font-semibold">{fmtPrice(r.price)}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-full bg-secondary grid place-items-center text-xs font-bold">{r.author[0]}</div>
                    <span className="text-xs text-muted-foreground">{r.author}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Star className="size-3.5 fill-primary text-primary" /> {r.stars}</span>
                </div>
                {tab === "mine" && (
                  <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Switch checked={r.published} onCheckedChange={() => togglePublish(r.id)} />
                      <span className="text-xs text-muted-foreground">{r.published ? "Public" : "Private"}</span>
                    </div>
                    <Link to="/chat/$sessionId" params={{ sessionId: r.id }} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                      <Pencil className="size-3" /> Edit
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}