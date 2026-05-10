import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Star, Clock, PlayCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/favorites")({
  component: FavoritesPage,
  head: () => ({ meta: [{ title: "My Favorites — IMHUNGRY" }] }),
});

const favs = [
  { id: "rigatoni", title: "Rustic Tuscan Rigatoni Bake", author: "Chef Marco Rossi", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=70", tag: "Italian • $$", color: "text-[oklch(0.5_0.15_140)]", rating: 4.9, time: "45 min" },
  { id: "padkrapao", title: "Authentic Pad Kra Pao with Crispy Egg", author: "Srisuda Kitchen", img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=700&q=70", tag: "Thai • $", color: "text-primary", rating: 4.8, time: "25 min" },
  { id: "quinoa", title: "Green Goddess Quinoa Power Bowl", author: "Wellness Eats", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=70", tag: "Vegan • $$$", color: "text-[oklch(0.5_0.15_140)]", rating: 5.0, time: "15 min" },
  { id: "ribeye", title: "Perfect Cast Iron Ribeye", author: "The Carnivore Kitchen", img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=70", tag: "Steakhouse • $$$$", color: "text-foreground", rating: 4.9, time: "30 min" },
];

function FavoritesPage() {
  const [tab, setTab] = useState<"starred" | "saved">("starred");
  return (
    <AppShell>
      <div className="px-8 py-8">
        <h1 className="text-3xl font-bold">My Favorites</h1>
        <p className="text-muted-foreground mt-1">Your curated collection of starred recipes.</p>
        <div className="inline-flex bg-card rounded-full p-1 border border-border mt-6 mb-8">
          {(["starred", "saved"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${tab === t ? "bg-secondary text-foreground" : "text-muted-foreground"}`}
            >
              {t === "starred" ? "Starred Recipes" : "Saved Collections"}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favs.map((f) => (
            <div key={f.id} className="bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3]">
                <img src={f.img} alt={f.title} className="w-full h-full object-cover" />
                <span className={`absolute top-3 left-3 bg-background/90 backdrop-blur px-2.5 py-1 rounded-md text-xs font-medium ${f.color}`}>{f.tag}</span>
                <button className="absolute top-3 right-3 size-8 grid place-items-center rounded-full bg-background/90 backdrop-blur">
                  <Star className="size-4 fill-primary text-primary" />
                </button>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg leading-tight">{f.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">By {f.author}</p>
                <div className="flex items-center gap-3 mt-3 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-[oklch(0.75_0.15_85)]"><Star className="size-3.5 fill-current" /> {f.rating}</span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="size-3.5" /> {f.time}</span>
                </div>
                <Button asChild className="w-full mt-4 rounded-full h-10">
                  <Link to="/cook/$tutorialId" params={{ tutorialId: f.id }}><PlayCircle className="size-4" /> Start Cooking</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}