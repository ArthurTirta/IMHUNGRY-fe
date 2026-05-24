// Mock data untuk halaman /favorites
// Backend mapping: tabel `favorites` (user_id, recipe_id) JOIN `recipes`.

export type Favorite = {
  id: string;
  title: string;
  author: string;
  img: string;
  tag: string;
  color: string; // tailwind utility class
  rating: number;
  timeMin: number;
};

export const favorites: Favorite[] = [
  { id: "rigatoni",  title: "Rustic Tuscan Rigatoni Bake",          author: "Chef Marco Rossi",      img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=70", tag: "Italian • $$",      color: "text-[oklch(0.5_0.15_140)]", rating: 4.9, timeMin: 45 },
  { id: "padkrapao", title: "Authentic Pad Kra Pao with Crispy Egg", author: "Srisuda Kitchen",      img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=700&q=70", tag: "Thai • $",          color: "text-primary",               rating: 4.8, timeMin: 25 },
  { id: "quinoa",    title: "Green Goddess Quinoa Power Bowl",       author: "Wellness Eats",        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=70", tag: "Vegan • $$$",       color: "text-[oklch(0.5_0.15_140)]", rating: 5.0, timeMin: 15 },
  { id: "ribeye",    title: "Perfect Cast Iron Ribeye",              author: "The Carnivore Kitchen",img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=70", tag: "Steakhouse • $$$$", color: "text-foreground",            rating: 4.9, timeMin: 30 },
];