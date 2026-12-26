import { Component, inject, OnInit, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SearchBar } from '../search-bar/search-bar';
import { MovieSearch } from '../movie-search/movie-search';
import { MovieService } from '../services/movie';
import { Movie } from '../models/movie';
import { environment } from '../../environments/environment';

@Component({
  imports: [NgIf, RouterLink, SearchBar, MovieSearch],   // F : movie-list héberge search-bar
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit {
  private movieService = inject(MovieService);

  movieList = signal<Movie[]>([]);              // tous les films TMDB
  searchResult = signal<Movie[] | null>(null);  // null = pas de recherche en cours
  message = signal('Loading movies...');        // texte affiché tant que la liste est vide
  backdropUrl = environment.backdropUrl;

  // Au démarrage du composant : on charge la liste des films
  ngOnInit(): void {
    // subscribe = on "écoute" l'Observable ; la réponse arrive plus tard
    this.movieService.getMovieList().subscribe({
      next: movies => this.movieList.set(movies),
      error: () => this.message.set('Movies could not be loaded. Check your connection and the API key in environment.ts.')
    });
  }

  // Reçoit le titre envoyé par le fils search-bar
  onSearch(title: string): void {
    if (title === '') {
      this.searchResult.set(null);   // zone vide -> on revient à la liste complète
      return;
    }
    this.movieService.getMovieByTitle(title).subscribe(movies => this.searchResult.set(movies));
  }
}
