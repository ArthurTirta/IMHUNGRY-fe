import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Star, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/library")({
  component: LibraryPage,
  head: () => ({ meta: [{ title: "Community Feed — IMHUNGRY" }] }),
});

const recipes = [
  { id: "1", title: "Heritage Roast Chicken", img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=70", region: "Jakarta Selatan", price: "Rp 150.000", author: "Marcus L.", stars: 320, big: true },
  { id: "2", title: "Vibrant Summer Quinoa Salad", img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=70", region: "Bandung", price: "Rp 45.000", author: "Sarah J.", stars: 450 },
  { id: "3", title: "Vibrant Summer Quinoa Salad", img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=70", region: "Bandung", price: "Rp 45.000", author: "Sarah J.", stars: 450 },
  { id: "4", title: "Heritage Roast Chicken", img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=70", region: "Jakarta Selatan", price: "Rp 150.000", author: "Marcus L.", stars: 220, big: true },
  { id: "5", title: "Vibrant Summer Quinoa Salad", img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=70", region: "Bandung", price: "Rp 45.000", author: "Sarah J.", stars: 450 },
  { id: "6", title: "Vibrant Summer Quinoa Salad", img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=70", region: "Bandung", price: "Rp 45.000", author: "Sarah J.", stars: 450 },
];

function LibraryPage() {
  return (
    <AppShell>
      <div className="px-8 py-8">
        <h1 className="text-3xl font-bold">Community Feed</h1>
        <p className="text-muted-foreground mt-1">Discover what the community is cooking up today.</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <div className="relative flex-1 min-w-64">
            <Search className="size-4 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search recipes..." className="pl-11 h-11 rounded-full bg-card" />
          </div>
          <button className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-card border border-border text-sm">Stars <ChevronDown className="size-4" /></button>
          <button className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-card border border-border text-sm">Price <ChevronDown className="size-4" /></button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {recipes.map((r) => (
            <Link
              key={r.id}
              to="/cook/$tutorialId"
              params={{ tutorialId: r.id }}
              className={`group bg-card rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-shadow ${r.big ? "sm:col-span-1" : ""}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{r.title}</h3>
                <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground border-t border-border pt-3 w-full">
                  <MapPin className="size-3 text-primary" /> {r.region} • <span className="text-primary font-semibold">{r.price}</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-full bg-secondary grid place-items-center text-xs font-bold">{r.author[0]}</div>
                    <span className="text-xs text-muted-foreground">{r.author}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Star className="size-3.5 fill-primary text-primary" /> {r.stars}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}