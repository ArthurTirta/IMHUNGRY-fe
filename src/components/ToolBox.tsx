/**
 * ToolBox
 * -------
 * Menampilkan satu alat masak sebagai kartu kecil.
 * - Emoji ikon otomatis berdasarkan nama alat
 * - Bila tool.timer_seconds > 0 → tombol ⏱ muncul untuk membuka timer mandiri
 * - Timer mandiri berdiri sendiri, TIDAK mempengaruhi video
 */
import { useEffect, useState } from "react";
import { Timer, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ToolItem } from "@/lib/api";

// ---------------------------------------------------------------------------
// Emoji mapping berdasarkan kata kunci nama alat
// ---------------------------------------------------------------------------

const TOOL_EMOJI_MAP: [RegExp, string][] = [
  [/wajan|frying pan|pan|penggorengan/i, "🥘"],
  [/spatula|solet/i, "🍳"],
  [/panci|pot|saucepan|rebus/i, "🫕"],
  [/piring|plate/i, "🍽️"],
  [/mangkok|mangkuk|bowl/i, "🥣"],
  [/sendok|spoon/i, "🥄"],
  [/garpu|fork/i, "🍴"],
  [/pisau|knife|chopper/i, "🔪"],
  [/talenan|cutting board/i, "🪵"],
  [/blender|juicer/i, "🫙"],
  [/mixer|whisk|kocokan/i, "🥚"],
  [/oven|panggang|microwave/i, "🔥"],
  [/kompor|stove|burner/i, "🔥"],
  [/cetakan|mold|loyang/i, "🎂"],
  [/saringan|strainer|sieve/i, "🫙"],
  [/rice cooker|magicom/i, "🍚"],
  [/kulkas|fridge|refrigerator/i, "❄️"],
  [/teko|kettle|pitcher/i, "🫖"],
  [/gelas|glass|cup|cangkir/i, "🥤"],
  [/mortar|cobek|ulekan/i, "🪨"],
  [/parutan|grater/i, "🫘"],
  [/penjepit|tong|clamp/i, "🦾"],
  [/frother|milk|susu/i, "🥛"],
  [/rolling pin|gilingan/i, "🍞"],
];

function getToolEmoji(name: string): string {
  for (const [pattern, emoji] of TOOL_EMOJI_MAP) {
    if (pattern.test(name)) return emoji;
  }
  return "🍴";
}

// ---------------------------------------------------------------------------
// Standalone countdown timer
// ---------------------------------------------------------------------------

function fmt(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

function StandaloneTimer({
  initialSeconds,
  toolName,
  onClose,
}: {
  initialSeconds: number;
  toolName: string;
  onClose: () => void;
}) {
  const [time, setTime] = useState(initialSeconds);
  const [running, setRunning] = useState(true);
  const finished = time <= 0;
  const pct = (time / initialSeconds) * 100;

  useEffect(() => {
    setTime(initialSeconds);
    setRunning(true);
  }, [initialSeconds]);

  useEffect(() => {
    if (!running || finished) return;
    const id = setInterval(() => setTime((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [running, finished]);

  return (
    <div className="mt-3 rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-primary/5 border-b border-border">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Timer className="size-4 text-primary" />
          <span>Timer — {toolName}</span>
        </div>
        <button
          onClick={onClose}
          className="text-xs text-muted-foreground hover:text-foreground leading-none"
        >
          ✕
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-border">
        <div
          className={`h-full transition-all ${finished ? "bg-green-500" : "bg-primary"}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Countdown */}
      <div className="px-5 py-4 text-center">
        <p
          className={`text-5xl font-bold tabular-nums tracking-tight ${
            finished ? "text-green-600" : "text-primary"
          }`}
        >
          {finished ? "✓ Selesai!" : fmt(time)}
        </p>

        {/* Controls */}
        <div className="flex gap-2 mt-4 justify-center">
          {!finished && (
            <Button
              size="sm"
              variant="secondary"
              className="rounded-full gap-1.5"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause className="size-3" /> : <Play className="size-3" />}
              {running ? "Pause" : "Lanjut"}
            </Button>
          )}
          <Button
            size="sm"
            variant="secondary"
            className="rounded-full gap-1.5"
            onClick={() => {
              setTime(initialSeconds);
              setRunning(true);
            }}
          >
            <RotateCcw className="size-3" /> Reset
          </Button>
          {!finished && (
            <Button
              size="sm"
              variant="secondary"
              className="rounded-full"
              onClick={() => setTime((t) => t + 60)}
            >
              +1 Min
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ToolBox card
// ---------------------------------------------------------------------------

export function ToolBox({ tool }: { tool: ToolItem }) {
  const [timerOpen, setTimerOpen] = useState(false);
  const hasTimer = !!tool.timer_seconds && tool.timer_seconds > 0;
  const emoji = getToolEmoji(tool.name);

  return (
    <div>
      <button
        type="button"
        onClick={() => hasTimer && setTimerOpen((o) => !o)}
        className={`
          flex flex-col items-center justify-center gap-1.5 w-24 h-20 rounded-xl border
          text-xs font-medium transition-all
          ${hasTimer
            ? "border-primary/40 bg-primary/5 hover:bg-primary/10 cursor-pointer"
            : "border-border bg-secondary/60 cursor-default"
          }
          ${timerOpen ? "ring-2 ring-primary/30" : ""}
        `}
      >
        <span className="text-2xl leading-none">{emoji}</span>
        <span className="text-center leading-tight px-1 line-clamp-2">{tool.name}</span>
        {hasTimer && (
          <span className="text-[10px] text-primary font-mono bg-primary/10 px-1.5 py-0.5 rounded-md leading-none">
            ⏱ {fmt(tool.timer_seconds!)}
          </span>
        )}
      </button>

      {timerOpen && hasTimer && (
        <StandaloneTimer
          initialSeconds={tool.timer_seconds!}
          toolName={tool.name}
          onClose={() => setTimerOpen(false)}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ToolBoxList — render semua alat dalam satu langkah
// ---------------------------------------------------------------------------

export function ToolBoxList({ tools }: { tools: ToolItem[] }) {
  if (!tools || tools.length === 0) return null;
  return (
    <div className="mt-3">
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
        Alat yang dipakai
      </p>
      <div className="flex flex-wrap gap-2">
        {tools.map((t) => (
          <ToolBox key={t.name} tool={t} />
        ))}
      </div>
    </div>
  );
}
