// A-7 : interface Movie = structure d'un film renvoyé par TMDB
// (générée à partir du JSON TMDB avec https://transform.tools/json-to-typescript)
export interface Movie {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

// Réponse de TMDB pour une LISTE de films (now_playing, search) :
// les films sont dans le tableau "results"
export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}
