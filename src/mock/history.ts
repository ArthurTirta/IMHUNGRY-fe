// Mock data untuk halaman /history
// Backend mapping: tabel `chat_sessions` (kolom: id, title, created_at, cover_img)
// JOIN ke tabel `recipes` via `recipe_id` (boleh NULL kalau chat belum menghasilkan resep).
// `published` mengikuti `recipes.visibility = 'public'`.

import { ListChecks, Tag, Clock, Flame, type LucideIcon } from "lucide-react";

export type ChatChip = { icon: LucideIcon; label: string; warm?: boolean };

export type ChatSession = {
  id: string;
  date: string;
  ts: number; // urutan kronologis utk sort
  title: string;
  img: string;
  chips: ChatChip[];
  recipeId: string | null;
  published: boolean;
};

export const historySessions: ChatSession[] = [
  {
    id: "seblak",
    date: "Today, 2:30 PM",
    ts: 3,
    title: "Perfecting Seblak Bandung",
    img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=70",
    chips: [
      { icon: ListChecks, label: "8 Steps" },
      { icon: Tag, label: "Rp 35.000", warm: true },
    ],
    recipeId: "r-seblak",
    published: false,
  },
  {
    id: "vegan",
    date: "Yesterday, 6:15 PM",
    ts: 2,
    title: "Quick Weeknight Vegan Meal Prep",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=70",
    chips: [
      { icon: ListChecks, label: "12 Steps" },
      { icon: Tag, label: "$24.50", warm: true },
    ],
    recipeId: null,
    published: false,
  },
  {
    id: "wellington",
    date: "Oct 20, 2023",
    ts: 1,
    title: "Mastering the Reverse Sear",
    img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=70",
    chips: [
      { icon: Clock, label: "45 mins" },
      { icon: Flame, label: "Advanced" },
    ],
    recipeId: "r-well",
    published: true,
  },
  {
    id: "ramen",
    date: "Oct 12, 2023",
    ts: 0,
    title: "Tonkotsu Ramen From Scratch",
    img: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=700&q=70",
    chips: [
      { icon: ListChecks, label: "20 Steps" },
      { icon: Flame, label: "Expert" },
    ],
    recipeId: "r-ramen",
    published: false,
  },
];