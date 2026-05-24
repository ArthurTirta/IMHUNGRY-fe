// Mock data untuk halaman /dashboard
// Backend mapping: aggregate query (COUNT, MAX) ke tabel `recipes` milik user
// + JOIN ke baris recipe paling baru di-edit dan paling banyak bintang.

export type DashboardStats = {
  menuCreated: number;
  publishedCount: number;
  topStars: number;
};

export type RecentlyModified = {
  id: string;
  title: string;
  img: string;
  updatedAt: string;
  status: "Private" | "Public";
  steps: number;
  region: string;
};

export type TopPublished = {
  id: string;
  title: string;
  img: string;
  stars: number;
  publishedAt: string;
  region: string;
};

export const dashboardStats: DashboardStats = {
  menuCreated: 24,
  publishedCount: 11,
  topStars: 612,
};

export const recentlyModified: RecentlyModified = {
  id: "seblak",
  title: "Spicy Seblak Bandung",
  img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=70",
  updatedAt: "Today, 14:30",
  status: "Private",
  steps: 8,
  region: "Jawa Barat",
};

export const topPublished: TopPublished = {
  id: "wellington",
  title: "Heritage Roast Chicken",
  img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=70",
  stars: 612,
  publishedAt: "Oct 12, 2023",
  region: "Jakarta Selatan",
};