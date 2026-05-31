import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PublicNav } from "@/components/PublicNav";
import { User, Lock, MapPin, Info, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { clearAuth, register } from "@/lib/api";

const REGIONS = [
  "Jawa Barat",
  "DKI Jakarta",
  "Jawa Tengah",
  "Jawa Timur",
  "Bali",
] as const;

export const Route = createFileRoute("/register")({
  component: RegisterPage,
  head: () => ({ meta: [{ title: "Join IMHUNGRY" }] }),
});

function RegisterPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password) {
      toast.error("Username dan password wajib diisi");
      return;
    }
    if (password.length < 6) {
      toast.error("Password minimal 6 karakter");
      return;
    }

    setLoading(true);
    clearAuth();

    try {
      await register(
        username.trim(),
        password,
        location || undefined,
      );
      toast.success("Akun berhasil dibuat! Selamat datang.");
      navigate({ to: "/history" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Pendaftaran gagal");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <PublicNav />
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-0 bg-card rounded-2xl overflow-hidden shadow-(--shadow-elevated) border border-border mt-8">
        <div className="relative h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80"
            alt="Indonesian cuisine"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <h2 className="text-2xl font-bold">Modern Culinary Intelligence.</h2>
            <p className="text-sm opacity-90 mt-2">Start your journey to perfectly orchestrated meals.</p>
          </div>
        </div>
        <div className="p-10">
          <h1 className="text-3xl font-bold text-primary">Join the Kitchen</h1>
          <p className="text-muted-foreground mt-2">
            Create your account to unlock personalized recipes and smart timers.
          </p>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label>Username</Label>
              <div className="relative">
                <User className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 h-12 rounded-xl"
                  placeholder="Enter your username"
                  disabled={loading}
                  autoComplete="username"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12 rounded-xl"
                  placeholder="Create a strong password"
                  disabled={loading}
                  autoComplete="new-password"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Geographic Location</Label>
              <div className="relative">
                <MapPin className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  disabled={loading}
                  className="w-full appearance-none pl-10 pr-10 h-12 rounded-xl border border-input bg-background text-sm"
                >
                  <option value="">Select your region (optional)</option>
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
                <ChevronDown className="size-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Info className="size-3" /> Helps us tailor local ingredient prices and availability.
              </p>
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 rounded-xl text-base"
              disabled={loading || !username.trim() || !password}
            >
              {loading ? "Creating account..." : (
                <>Start Cooking <ArrowRight className="size-4" /></>
              )}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-semibold">Log in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
