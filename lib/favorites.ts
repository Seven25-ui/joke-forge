export interface SavedJoke {
  id: string;
  content: string;
  language?: string;
  mood?: string;
  savedAt: number;
}

const KEY = "jokeforge:favorites";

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
