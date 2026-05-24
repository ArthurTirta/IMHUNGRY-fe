// Mock data untuk halaman /chat/:sessionId
// Backend mapping:
//   - ingredients/fillings/steps → tabel `recipe_ingredients` & `recipe_steps`
//   - cookIngredients            → JOIN recipe_ingredients ↔ market_prices
//   - cookTools                  → tabel `recipe_tools`
//   - requirementChecklist       → konstanta UI (boleh disimpan di kolom JSON `recipes.checklist`)

export const ingredients: string[] = [
  "3 cm Kencur (Aromatic Ginger) — Crucial",
  "5–8 Rawit Merah (Bird's Eye Chili)",
  "3 Cloves Garlic",
  "2 Shallots",
];

export const fillings: string[] = [
  "Kerupuk Bawang (Soaked)",
  "1 Egg",
  "Sawi",
  "Bakso",
];

export const steps: string[] = [
  "Soak kerupuk in hot water until slightly soft.",
  "Blend or pound the bumbu halus until very fine.",
  "Sauté bumbu until fragrant, add egg and scramble.",
  "Add water, wait for boil, then add all fillings.",
];

export type CookIngredient = { name: string; img: string; price: string; qty: string };

export const cookIngredients: CookIngredient[] = [
  { name: "Kencur (Aromatic Ginger)",     img: "https://images.unsplash.com/photo-1599909533734-2dc60c2589f0?auto=format&fit=crop&w=400&q=70", price: "Rp 3.000", qty: "3 cm" },
  { name: "Rawit Merah (Bird's Eye Chili)", img: "https://images.unsplash.com/photo-1583119022894-919a68a3d0e3?auto=format&fit=crop&w=400&q=70", price: "Rp 4.000", qty: "5–8 pcs" },
  { name: "Garlic",                        img: "https://images.unsplash.com/photo-1471197751950-71ee5fa57c41?auto=format&fit=crop&w=400&q=70", price: "Rp 2.000", qty: "3 cloves" },
  { name: "Shallots",                      img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=70", price: "Rp 2.500", qty: "2 pcs" },
  { name: "Kerupuk Bawang",                img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=70", price: "Rp 8.000", qty: "100 g" },
  { name: "Egg",                           img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=70", price: "Rp 2.500", qty: "1 pc" },
];

export type CookTool = { name: string; img: string };

export const cookTools: CookTool[] = [
  { name: "Mortar & Pestle (Cobek)", img: "https://images.unsplash.com/photo-1604908554049-2ada6c1ed5c7?auto=format&fit=crop&w=400&q=70" },
  { name: "Wok / Frying Pan",        img: "https://images.unsplash.com/photo-1556909114-44e3e9399a2d?auto=format&fit=crop&w=400&q=70" },
  { name: "Spatula",                 img: "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=400&q=70" },
  { name: "Bowl for Soaking",        img: "https://images.unsplash.com/photo-1609501676725-7186f017a4b7?auto=format&fit=crop&w=400&q=70" },
];

export const requirementChecklist: string[] = [
  "All ingredients above are gathered and measured.",
  "Cooking tools are clean and within reach.",
  "Workspace and stove are ready.",
  "Read through the steps once before starting.",
];