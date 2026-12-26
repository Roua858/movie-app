import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Movie, MovieResponse } from '../models/movie';

// A-6 / B : service movie (ng g s services/movie)
// La classe s'appelle MovieService pour ne pas la confondre avec l'interface Movie
@Service()
export class MovieService {
  // B : injection du service HttpClient
  private httpClient = inject(HttpClient);
  private apiKey = environment.apiKey;
  private apiUrl = environment.apiUrl;

  // Liste des films de TMDB (films actuellement au cinéma)
  getMovieList(): Observable<Movie[]> {
    return this.httpClient
      .get<MovieResponse>(`${this.apiUrl}/movie/now_playing?api_key=${this.apiKey}`)
      .pipe(map(response => response.results)); // on garde seulement le tableau de films
  }

  // Un film selon son identifiant
  getMovieById(id: number): Observable<Movie> {
    return this.httpClient.get<Movie>(`${this.apiUrl}/movie/${id}?api_key=${this.apiKey}`);
  }

  // Films dont le titre correspond au texte saisi
  getMovieByTitle(title: string): Observable<Movie[]> {
    return this.httpClient
      .get<MovieResponse>(`${this.apiUrl}/search/movie?query=${encodeURIComponent(title)}&api_key=${this.apiKey}`)
      .pipe(map(response => response.results));
  }

  // ---------- Wish list (films ajoutés avec le cœur) ----------
  wishlist = signal<Movie[]>(this.loadWishlist());

  isInWishlist(id: number): boolean {
    return this.wishlist().some(m => m.id === id);
  }

  toggleWishlist(movie: Movie): void {
    if (this.isInWishlist(movie.id)) {
      this.wishlist.update(list => list.filter(m => m.id !== movie.id));
    } else {
      this.wishlist.update(list => [...list, movie]);
    }
    try { localStorage.setItem('wishlist', JSON.stringify(this.wishlist())); } catch {}
  }

  private loadWishlist(): Movie[] {
    try { return JSON.parse(localStorage.getItem('wishlist') ?? '[]'); } catch { return []; }
  }
}
