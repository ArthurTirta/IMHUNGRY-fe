// Mock data untuk halaman /cook/:tutorialId
// Backend mapping: tabel `recipe_steps` (recipe_id, step_number, title, description,
// optional `timer_seconds` & `timer_label`). Field `done`/`current` di sini hanya
// state UI awal — di backend dihitung dari progress user.

export type CookStep = {
  n: number;
  title: string;
  desc: string;
  done?: boolean;
  current?: boolean;
  timer?: { label: string; value: number };
};

export const stepsData: CookStep[] = [
  {
    n: 1,
    title: "Prep the Beef",
    desc: "Season the beef tenderloin generously with salt and pepper. Sear on all sides in a hot skillet with oil until browned.",
    done: true,
  },
  {
    n: 2,
    title: "Make Duxelles",
    desc: "Finely chop the mushrooms, shallots, and thyme. Sauté in butter until all moisture has evaporated and the mixture is a dry paste.",
    current: true,
    timer: { label: "COOK DOWN MUSHROOMS", value: 263 },
  },
  {
    n: 3,
    title: "Wrap and Chill",
    desc: "Lay out prosciutto, spread duxelles, and wrap the beef tightly. Chill in the fridge to set the shape.",
  },
  {
    n: 4,
    title: "Pastry & Bake",
    desc: "Wrap the chilled log in puff pastry, brush with egg wash, score the top, and bake until golden brown.",
  },
];