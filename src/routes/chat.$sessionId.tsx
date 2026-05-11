import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Paperclip, Mic, Send, MoreVertical, Sparkles, CheckCircle2, ChefHat, UtensilsCrossed, ListChecks, ArrowRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/chat/$sessionId")({
  component: ChatSession,
  head: () => ({ meta: [{ title: "AI Kitchen Chat — IMHUNGRY" }] }),
});

const ingredients = [
  "3 cm Kencur (Aromatic Ginger) — Crucial",
  "5–8 Rawit Merah (Bird's Eye Chili)",
  "3 Cloves Garlic",
  "2 Shallots",
];
const fillings = ["Kerupuk Bawang (Soaked)", "1 Egg", "Sawi", "Bakso"];
const steps = [
  "Soak kerupuk in hot water until slightly soft.",
  "Blend or pound the bumbu halus until very fine.",
  "Sauté bumbu until fragrant, add egg and scramble.",
  "Add water, wait for boil, then add all fillings.",
];

const cookIngredients = [
  { name: "Kencur (Aromatic Ginger)", img: "https://images.unsplash.com/photo-1599909533734-2dc60c2589f0?auto=format&fit=crop&w=400&q=70", price: "Rp 3.000", qty: "3 cm" },
  { name: "Rawit Merah (Bird's Eye Chili)", img: "https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?auto=format&fit=crop&w=400&q=70", price: "Rp 4.000", qty: "5–8 pcs" },
  { name: "Garlic", img: "https://images.unsplash.com/photo-1471197751950-71ee5fa57c41?auto=format&fit=crop&w=400&q=70", price: "Rp 2.000", qty: "3 cloves" },
  { name: "Shallots", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=70", price: "Rp 2.500", qty: "2 pcs" },
  { name: "Kerupuk Bawang", img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=70", price: "Rp 8.000", qty: "100 g" },
  { name: "Egg", img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=70", price: "Rp 2.500", qty: "1 pc" },
];

const cookTools = [
  { name: "Mortar & Pestle (Cobek)", img: "https://images.unsplash.com/photo-1604908554049-2ada6c1ed5c7?auto=format&fit=crop&w=400&q=70" },
  { name: "Wok / Frying Pan", img: "https://images.unsplash.com/photo-1556909114-44e3e9399a2d?auto=format&fit=crop&w=400&q=70" },
  { name: "Spatula", img: "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=400&q=70" },
  { name: "Bowl for Soaking", img: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=400&q=70" },
];

const requirementChecklist = [
  "All ingredients above are gathered and measured.",
  "Cooking tools are clean and within reach.",
  "Workspace and stove are ready.",
  "Read through the steps once before starting.",
];

type Tab = "recipe" | "cook" | "requirement";

function ChatSession() {
  const [tab, setTab] = useState<Tab>("recipe");
  return (
    <AppShell>
      <div className="flex flex-col h-screen">
        <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-border bg-background">
          <div className="inline-flex bg-secondary rounded-full p-1">
            {([
              { id: "recipe", label: "Recipe", icon: Sparkles },
              { id: "cook", label: "Cook", icon: ChefHat },
              { id: "requirement", label: "Requirement", icon: ListChecks },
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
          <button className="size-9 grid place-items-center rounded-full hover:bg-secondary"><MoreVertical className="size-5 text-muted-foreground" /></button>
        </div>
        {tab === "recipe" && (
        <div className="flex-1 overflow-y-auto px-6 py-8 bg-secondary/30">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex justify-center">
              <span className="text-xs text-muted-foreground bg-card px-3 py-1 rounded-full border border-border">Today, 14:30</span>
            </div>
            {/* User msg */}
            <div className="flex justify-end">
              <div className="bg-secondary rounded-2xl rounded-tr-sm px-5 py-3 max-w-xl text-sm">
                I want to make an authentic Seblak Bandung. I have some basic kerupuk, but I need it to be really spicy and fragrant. What exactly do I need for the perfect bumbu, and how much will it roughly cost around here in Jawa Barat?
              </div>
            </div>
            {/* AI msg */}
            <div className="flex gap-3">
              <div className="size-9 shrink-0 rounded-full bg-[oklch(0.55_0.2_290)] grid place-items-center text-white">
                <Sparkles className="size-4" />
              </div>
              <div className="bg-card rounded-2xl rounded-tl-sm border border-border max-w-2xl overflow-hidden shadow-[var(--shadow-soft)]">
                <div className="px-5 pt-5">
                  <p className="text-sm">
                    Excellent choice! The secret to authentic Seblak Bandung lies entirely in the <strong>kencur</strong> (aromatic ginger) and finding the right balance of heat. Here is a perfected, authentic recipe draft tailored for you, with estimated local market prices for Jawa Barat.
                  </p>
                </div>
                <div className="relative mt-4 mx-5 rounded-xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=70" alt="Seblak" className="w-full h-56 object-cover" />
                  <span className="absolute bottom-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-md">Rp 15.000 – 25.000</span>
                  <span className="absolute bottom-3 left-32 bg-foreground/90 text-background text-xs px-2.5 py-1 rounded-md">Jawa Barat Est.</span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold">Authentic Spicy Seblak</h3>
                  <div className="grid md:grid-cols-2 gap-6 mt-4">
                    <div>
                      <h4 className="text-primary font-semibold text-sm mb-2 flex items-center gap-2">🌶 THE BUMBU HALUS</h4>
                      <ul className="space-y-1.5 text-sm">
                        {ingredients.map((i) => (
                          <li key={i} className="flex gap-2"><CheckCircle2 className="size-4 text-[oklch(0.6_0.14_160)] shrink-0 mt-0.5" /> <span>{i}</span></li>
                        ))}
                      </ul>
                      <h4 className="text-primary font-semibold text-sm mt-4 mb-2">MAIN FILLINGS</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {fillings.map((f) => <span key={f} className="text-xs bg-secondary px-2.5 py-1 rounded-md">{f}</span>)}
                      </div>
                    </div>
                    <div className="bg-secondary/60 rounded-xl p-4">
                      <h4 className="font-semibold text-sm mb-3">PREP OVERVIEW</h4>
                      <ol className="space-y-2.5 text-sm">
                        {steps.map((s, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="text-primary font-bold shrink-0">{i + 1}</span>
                            <span className="text-foreground/80">{s}</span>
                          </li>
                        ))}
                      </ol>
                      <Button size="sm" className="w-full mt-4 rounded-full" onClick={() => setTab("cook")}>
                        Next: View Cook Details <ArrowRight className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}
        {tab === "cook" && (
          <div className="flex-1 overflow-y-auto px-6 py-8 bg-secondary/30">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold flex items-center gap-2"><ChefHat className="size-5 text-primary" /> Ingredients You Need</h2>
              <p className="text-sm text-muted-foreground mb-5">Estimated local market prices • Jawa Barat</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cookIngredients.map((i) => (
                  <div key={i.name} className="bg-card rounded-2xl border border-border overflow-hidden shadow-[var(--shadow-soft)]">
                    <img src={i.img} alt={i.name} className="w-full h-32 object-cover" />
                    <div className="p-4">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-semibold text-sm">{i.name}</h3>
                        <span className="text-primary font-bold text-sm whitespace-nowrap">{i.price}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Qty: {i.qty}</p>
                    </div>
                  </div>
                ))}
              </div>
              <h2 className="text-2xl font-bold mt-10 flex items-center gap-2"><UtensilsCrossed className="size-5 text-primary" /> Tools Required</h2>
              <p className="text-sm text-muted-foreground mb-5">Make sure these are clean and ready.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cookTools.map((t) => (
                  <div key={t.name} className="bg-card rounded-2xl border border-border overflow-hidden shadow-[var(--shadow-soft)]">
                    <img src={t.img} alt={t.name} className="w-full h-28 object-cover" />
                    <div className="p-3 text-sm font-medium text-center">{t.name}</div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-8">
                <Button size="lg" className="rounded-full" onClick={() => setTab("requirement")}>
                  Next: Check Requirements <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
        {tab === "requirement" && (
          <div className="flex-1 overflow-y-auto px-6 py-8 bg-secondary/30">
            <div className="max-w-2xl mx-auto bg-card rounded-2xl border border-border p-6 shadow-[var(--shadow-soft)]">
              <h2 className="text-2xl font-bold flex items-center gap-2"><ListChecks className="size-5 text-primary" /> Pre-Cook Checklist</h2>
              <p className="text-sm text-muted-foreground mt-1 mb-5">Tick everything off before launching Cook Mode.</p>
              <ul className="space-y-3">
                {requirementChecklist.map((c, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 border border-border">
                    <input type="checkbox" className="size-5 mt-0.5 accent-[var(--primary)]" defaultChecked={i < 2} />
                    <span className="text-sm">{c}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="w-full mt-6 rounded-full h-12 text-base">
                <Link to="/cook/$tutorialId" params={{ tutorialId: "seblak" }}>
                  Continue to Cook Mode <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        )}
        {tab === "recipe" && (
        <div className="border-t border-border bg-background px-6 py-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <Paperclip className="size-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Ask about ingredients, substitutes, or techniques..." className="pl-12 pr-24 h-14 rounded-full bg-card shadow-[var(--shadow-soft)]" />
              <button className="absolute right-14 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><Mic className="size-5" /></button>
              <button className="absolute right-2 top-1/2 -translate-y-1/2 size-10 rounded-full bg-primary text-primary-foreground grid place-items-center"><Send className="size-4" /></button>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-2">AI can make mistakes. Verify critical recipe steps.</p>
          </div>
        </div>
        )}
      </div>
    </AppShell>
  );
}