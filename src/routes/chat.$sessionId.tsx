import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Paperclip, Mic, Send, MoreVertical, Sparkles, CheckCircle2 } from "lucide-react";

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

function ChatSession() {
  return (
    <AppShell>
      <div className="flex flex-col h-screen">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background">
          <div />
          <button className="size-9 grid place-items-center rounded-full hover:bg-secondary"><MoreVertical className="size-5 text-muted-foreground" /></button>
        </div>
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
                      <Button asChild size="sm" className="w-full mt-4 rounded-full">
                        <Link to="/cook/$sessionId" params={{ sessionId: "seblak" }}>Open Cook Mode</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
      </div>
    </AppShell>
  );
}