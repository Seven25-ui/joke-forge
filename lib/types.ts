export type Language = "bisaya" | "tagalog" | "english";
export type Mood = "corny" | "hugot" | "programming" | "office" | "dark-safe";

export interface Joke {
  id: string;
  content: string;
  language: Language;
  mood: Mood;
  source: "ai" | "user" | "seed";
  elo: number;
  votes_up: number;
  votes_down: number;
  reactions_laugh?: number;
  reactions_fire?: number;
  reactions_skull?: number;
  created_at: string;
}

export interface GenerateResponse {
  jokes: Joke[];
}

export interface BattleResponse {
  jokes: Joke[];
}