# Mock Data

Setiap file di folder ini mensimulasikan response API/database untuk satu halaman.
Saat backend (Lovable Cloud / Supabase) sudah siap, cukup ganti `export const ...`
menjadi `fetch`/`useQuery` ke tabel dengan **bentuk tipe yang sama**.

| File | Halaman | Tabel backend (rencana) |
|------|---------|--------------------------|
| `history.ts` | `/history` | `chat_sessions` + `recipes` |
| `library.ts` | `/library` | `recipes` (global + mine) |
| `favorites.ts` | `/favorites` | `favorites` join `recipes` |
| `dashboard.ts` | `/dashboard` | aggregate dari `recipes` |
| `chat-session.ts` | `/chat/:sessionId` | `messages` + `recipes` + `ingredients` + `tools` |
| `cook.ts` | `/cook/:tutorialId` | `recipe_steps` |