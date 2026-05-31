import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PublicNav } from "@/components/PublicNav";
import { getValidAuthSession } from "@/lib/api";
import { UserPlus, MessageSquare, PlayCircle, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "IMHUNGRY — AI-Powered Culinary Intelligence" },
      { name: "description", content: "Personalized recipes synced with interactive video guides and real-time local ingredient pricing." },
    ],
  }),
});

const pillars = [
  { icon: UserPlus, title: "Smart Onboarding", color: "bg-[oklch(0.88_0.08_165)] text-[oklch(0.25_0.04_165)]", desc: "Tell us your dietary needs, pantry staples, and location. We calculate personalized regional pricing so you know exactly what dinner costs before you start." },
  { icon: MessageSquare, title: "AI Kitchen Chat", color: "bg-[oklch(0.88_0.06_280)] text-[oklch(0.35_0.15_280)]", desc: "Conversational recipe generation. Ask for a 'quick pasta with whatever's in my fridge' and get a step-by-step guide instantly." },
  { icon: PlayCircle, title: "Cook Mode", color: "bg-[oklch(0.92_0.05_45)] text-primary", desc: "YouTube-synced steps with smart, tactile timers. The recipe advances as the video plays." },
  { icon: BookOpen, title: "Public Library", color: "bg-secondary text-foreground", desc: "Discover community-driven recipes. Explore collections, save your favorites, and share your own culinary creations with the world." },
];

const heroFoods = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=70",
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=70",
];

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const session = getValidAuthSession();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-title", { y: 40, opacity: 0, duration: 1, ease: "power3.out" });
      gsap.from(".hero-sub", { y: 20, opacity: 0, duration: 0.9, delay: 0.2, ease: "power3.out" });
      gsap.from(".hero-cta > *", { y: 20, opacity: 0, duration: 0.6, delay: 0.4, stagger: 0.1, ease: "power2.out" });
      gsap.from(".hero-tile", {
        opacity: 0,
        scale: 1.1,
        duration: 1.2,
        stagger: { amount: 0.6, from: "random" },
        ease: "power2.out",
      });

      gsap.utils.toArray<HTMLElement>(".pillar-card").forEach((el, i) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          delay: i * 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      gsap.from(".price-card", {
        x: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".price-card", start: "top 80%" },
      });
      gsap.from(".price-text > *", {
        x: -40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".price-text", start: "top 80%" },
      });

      gsap.from(".cta-block", {
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: ".cta-block", start: "top 85%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="min-h-screen bg-background">
      <PublicNav />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-6 opacity-40">
          {heroFoods.map((src, i) => (
            <img key={i} src={src} alt="" className="hero-tile h-full w-full object-cover" loading="lazy" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="relative max-w-4xl mx-auto text-center px-6 py-20 md:py-28">
          <h1 className="hero-title text-4xl md:text-6xl font-extrabold tracking-tight">
            AI-Powered <span className="text-primary">Culinary Intelligence</span>
          </h1>
          <p className="hero-sub mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Personalized recipes perfectly synced with interactive video guides, featuring real-time local ingredient pricing to keep your budget on track.
          </p>
          <div className="hero-cta mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="rounded-full px-7 h-12 text-base shadow-[var(--shadow-elevated)]">
              <Link to={session ? "/dashboard" : "/register"}>
                {session ? "Go to My Kitchen" : "Start Cooking Now"}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7 h-12 text-base bg-background/80">
              <Link to="/library" search={{ tab: "global" }}>
                <PlayCircle className="size-5" /> See How It Works
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Core pillars */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Core Pillars</h2>
          <p className="text-muted-foreground mt-2">Everything you need from prep to plate.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {pillars.map((p) => (
            <div key={p.title} className="pillar-card rounded-2xl bg-card border border-border p-7 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all">
              <div className={`size-11 rounded-xl grid place-items-center mb-5 ${p.color}`}>
                <p.icon className="size-5" />
              </div>
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Geographic price scraping */}
      <section className="bg-secondary/60">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="price-text">
            <h2 className="text-3xl md:text-4xl font-bold">Geographic Price Scraping</h2>
            <p className="text-muted-foreground mt-4 max-w-md">
              We believe in total transparency. Our AI constantly scrapes local grocery data to provide you with the most accurate recipe costs based on your exact location.
            </p>
            <ul className="mt-6 space-y-3">
              {["Real-time local market data", "Budget-conscious recipe sorting", "Cost breakdown per serving"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="size-5 text-[oklch(0.6_0.14_160)]" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="price-card relative bg-card rounded-2xl p-6 shadow-[var(--shadow-elevated)] border border-border">
            <span className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">Jawa Barat</span>
            <div className="flex justify-between items-start mb-5">
              <h3 className="text-xl font-bold">Nasi Goreng Special</h3>
              <span className="text-primary font-bold text-lg">Rp 25.000</span>
            </div>
            <div className="space-y-3 text-sm">
              {[["Rice (200g)", "Rp 4.000"], ["Eggs (2)", "Rp 5.000"], ["Chicken (100g)", "Rp 8.000"], ["Bumbu & Spices", "Rp 8.000"]].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-border/60 pb-2">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--gradient-hero)]">
        <div className="cta-block max-w-3xl mx-auto text-center px-6 py-20 ">
          <h2 className="text-3xl md:text-4xl font-bold">Join the Future of Cooking</h2>
          <p className="mt-3 opacity-90 font-bold">Experience the perfect blend of AI intelligence and culinary passion.</p>
          <Button asChild size="lg" variant="secondary" className="mt-8 rounded-full h-12 px-8 text-base bg-background text-primary hover:bg-background/90">
            <Link to={session ? "/dashboard" : "/register"}>
              {session ? "Go to My Kitchen" : "Start Cooking Now"} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap justify-between items-center gap-4">
          <span className="text-xl font-extrabold text-primary">IMHUNGRY</span>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/library" search={{ tab: "global" }} className="hover:text-foreground">Library</Link>
            <Link to="/login" className="hover:text-foreground">Log in</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
