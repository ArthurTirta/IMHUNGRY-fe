const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:8000";

// ---------------------------------------------------------------------------
// HTTP helpers
// ---------------------------------------------------------------------------

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) clearAuth();
    throw new Error((data as { detail?: string }).detail ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Domain types (mirror backend Pydantic schemas)
// ---------------------------------------------------------------------------

export type ToolItem = { name: string; timer_seconds?: number | null };
export type Ingredient = { name: string; amount: string; price: number };
export type CookingTool = { name: string; amount: string };
export type RecipeStep = {
  timestamp: number;
  instruction: string;
  tools: ToolItem[];
};
export type RecipeTutorial = {
  ingredients: Ingredient[];
  tools: CookingTool[];
  steps: RecipeStep[];
};
export type RecipeData = {
  estimated_budget: number;
  video_id: string;
  tutorial: RecipeTutorial;
};

export type SearchSource = {
  title: string | null;
  uri: string;
};

export type MessageEntry = {
  question: string;
  answer: string;
  recipe_id: string | null;
  recipe: RecipeData | null;
  sources?: SearchSource[] | null;
};

export type ChatMessageResponse = {
  session_id: string;
  messages: MessageEntry[];
};

export type ChatSessionDetail = {
  session_id: string;
  title: string | null;
  messages: MessageEntry[];
};

export type HistoryItem = {
  session_id: string;
  title: string | null;
  created_at: string;
};

export type RecipeDetail = {
  id: string;
  session_id: string | null;
  title: string;
  video_id: string;
  recipe: RecipeData;
  visibility: number;
  stars: number;
  created_at: string;
};

export type LoginResponse = {
  access_token: string;
  user_id: string;
  username: string;
  location: string | null;
};

// ---------------------------------------------------------------------------
// Auth helpers
// ---------------------------------------------------------------------------

export function saveAuth(data: LoginResponse) {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", data.access_token);
  localStorage.setItem("user_id", String(data.user_id));
  localStorage.setItem("username", data.username);
  if (data.location) localStorage.setItem("location", data.location);
}

export function clearAuth() {
  if (typeof window === "undefined") return;
  ["token", "user_id", "username", "location"].forEach((k) =>
    localStorage.removeItem(k),
  );
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const json = atob(part.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeJwtPayload(token);
  if (!payload || typeof payload.exp !== "number") return true;
  return payload.exp * 1000 <= Date.now();
}

/** Session valid jika JWT ada, belum expired, dan data user lengkap. */
export function getValidAuthSession(): { username: string; userId: string } | null {
  const token = getToken();
  if (!token || isTokenExpired(token)) {
    clearAuth();
    return null;
  }
  const username = localStorage.getItem("username");
  const userId = localStorage.getItem("user_id");
  if (!username || !userId) {
    clearAuth();
    return null;
  }
  return { username, userId };
}

export function getCurrentUserId(): string | null {
  return getValidAuthSession()?.userId ?? null;
}

export function getUsername(): string | null {
  return getValidAuthSession()?.username ?? null;
}

export function isLoggedIn(): boolean {
  return getValidAuthSession() !== null;
}

/** Hapus JWT & data user dari browser (logout / Leave). */
export function logout() {
  clearAuth();
}

// ---------------------------------------------------------------------------
// API functions
// ---------------------------------------------------------------------------

export async function login(
  username: string,
  password: string,
): Promise<LoginResponse> {
  const data = await request<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  saveAuth(data);
  return data;
}

export async function register(
  username: string,
  password: string,
  location?: string,
): Promise<LoginResponse> {
  const data = await request<LoginResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, password, location: location || null }),
  });
  saveAuth(data);
  return data;
}

export async function sendMessage(
  message: string,
  sessionId?: string,
): Promise<ChatMessageResponse> {
  return request<ChatMessageResponse>("/chat/message", {
    method: "POST",
    body: JSON.stringify({ message, session_id: sessionId ?? "" }),
  });
}

export async function getSessionDetail(
  sessionId: string,
): Promise<ChatSessionDetail> {
  return request<ChatSessionDetail>(`/chat/session/${sessionId}`);
}

export async function getChatHistory(): Promise<HistoryItem[]> {
  const userId = getCurrentUserId();
  if (!userId) throw new Error("Belum login");
  return request<HistoryItem[]>(`/chat/history/${userId}`);
}

export async function getRecipe(recipeId: string): Promise<RecipeDetail> {
  return request<RecipeDetail>(`/recipe/${recipeId}`);
}

// ---------------------------------------------------------------------------
// Library
// ---------------------------------------------------------------------------

export type LibraryItem = {
  id: string;
  session_id: string;
  title: string;
  video_id: string;
  stars: number;
  visibility: number; // 0 = private, 1 = public
  creator: string;
  created_at: string;
};

export async function getPublicLibrary(): Promise<LibraryItem[]> {
  return request<LibraryItem[]>("/library");
}

export async function getMyLibrary(): Promise<LibraryItem[]> {
  return request<LibraryItem[]>("/library/mine");
}

export async function getStarredLibrary(): Promise<LibraryItem[]> {
  return request<LibraryItem[]>("/library/starred");
}

export async function publishRecipe(recipeId: string): Promise<void> {
  await request("/library/publish", {
    method: "POST",
    body: JSON.stringify({ recipe_id: recipeId }),
  });
}

export async function unpublishRecipe(recipeId: string): Promise<void> {
  await request("/library/unpublish", {
    method: "POST",
    body: JSON.stringify({ recipe_id: recipeId }),
  });
}

export async function toggleStar(recipeId: string): Promise<{ message: string; new_total_stars: number }> {
  return request(`/library/${recipeId}/star`, { method: "PUT" });
}

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

export type DashboardStats = {
  menu_created: number;
  published_count: number;
  top_stars: number;
  starred_count: number;
};

export type DashboardRecipeHighlight = {
  recipe_id: string;
  session_id: string;
  title: string;
  video_id: string;
  stars: number;
  visibility: number;
  steps: number;
  created_at: string;
  location: string | null;
};

export type DashboardData = {
  stats: DashboardStats;
  recently_modified: DashboardRecipeHighlight | null;
  top_published: DashboardRecipeHighlight | null;
};

export async function getDashboard(): Promise<DashboardData> {
  return request<DashboardData>("/dashboard");
}
