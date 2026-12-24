export interface SavedJoke {
  id: string;
  content: string;
  language?: string;
  mood?: string;
  savedAt: number;
}

const KEY = "jokeforge:favorites";

// --- LocalStorage fallback (not logged in) ---
export function getFavorites(): SavedJoke[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as SavedJoke[]) : [];
  } catch {
    return [];
  }
}

export function saveFavorites(list: SavedJoke[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function isFavorite(id: string): boolean {
  return getFavorites().some((j) => j.id === id);
}

export function addFavorite(joke: SavedJoke) {
  const list = getFavorites();
  if (list.some((j) => j.id === joke.id)) return;
  list.unshift(joke);
  saveFavorites(list);
}

export function removeFavorite(id: string) {
  saveFavorites(getFavorites().filter((j) => j.id !== id));
}

export function toggleFavorite(joke: SavedJoke): boolean {
  if (isFavorite(joke.id)) {
    removeFavorite(joke.id);
    return false;
  }
  addFavorite(joke);
  return true;
}

// --- DB-based functions (logged in) ---
export async function fetchFavoritesFromDB(): Promise<SavedJoke[]> {
  try {
    const res = await fetch("/api/favorites");
    if (!res.ok) return [];
    const data = await res.json();
    return (data.favorites ?? []).map((f: any) => ({
      id: f.joke_id,
      content: f.content,
      language: f.language,
      mood: f.mood,
      savedAt: new Date(f.created_at).getTime(),
    }));
  } catch {
    return [];
  }
}

export async function saveFavoriteToDB(joke: SavedJoke): Promise<boolean> {
  try {
    const res = await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jokeId: joke.id,
        content: joke.content,
        language: joke.language,
        mood: joke.mood,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function removeFavoriteFromDB(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/favorites?jokeId=${id}`, {
      method: "DELETE",
    });
    return res.ok;
  } catch {
    return false;
  }
}