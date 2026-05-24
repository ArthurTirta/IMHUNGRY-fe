// Mock data untuk halaman /library (Book Recipe)
// Backend mapping: tabel `recipes`
//   - globalRecipes  → SELECT * FROM recipes WHERE visibility='public'
//   - myRecipes      → SELECT * FROM recipes WHERE author_id = auth.uid()

export type Recipe = {
  id: string;
  title: string;
  img: string;
  region: string;
  price: number; // IDR
  author: string;
  stars: number;
  mine: boolean;
  published: boolean;
};

export const globalRecipes: Recipe[] = [
  { id: "1", title: "Heritage Roast Chicken",        img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=70", region: "Jakarta Selatan", price: 150000, author: "Marcus L.",   stars: 320, mine: false, published: true },
  { id: "2", title: "Vibrant Summer Quinoa Salad",   img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=70", region: "Bandung",          price: 45000,  author: "Sarah J.",    stars: 450, mine: false, published: true },
  { id: "3", title: "Spicy Seblak Bandung",          img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70", region: "Bandung",          price: 25000,  author: "Dewi K.",     stars: 612, mine: false, published: true },
  { id: "4", title: "Tonkotsu Ramen Bowl",           img: "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=800&q=70", region: "Jakarta Pusat",   price: 85000,  author: "Hiro T.",     stars: 280, mine: false, published: true },
  { id: "5", title: "Pad Kra Pao Crispy Egg",        img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=70", region: "Surabaya",         price: 38000,  author: "Srisuda K.",  stars: 198, mine: false, published: true },
  { id: "6", title: "Tuscan Rigatoni Bake",          img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=70", region: "Bali",             price: 120000, author: "Marco R.",    stars: 502, mine: false, published: true },
];

export const myRecipes: Recipe[] = [
  { id: "m1", title: "Mom's Chicken Soto",        img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=70", region: "Jawa Barat", price: 28000, author: "You", stars: 12, mine: true, published: true  },
  { id: "m2", title: "Late-Night Nasi Goreng",    img: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=70", region: "Jawa Barat", price: 18000, author: "You", stars: 0,  mine: true, published: false },
  { id: "m3", title: "Spicy Seblak Bandung",      img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=70", region: "Jawa Barat", price: 25000, author: "You", stars: 4,  mine: true, published: false },
];

export const fmtPrice = (p: number) => `Rp ${p.toLocaleString("id-ID")}`;