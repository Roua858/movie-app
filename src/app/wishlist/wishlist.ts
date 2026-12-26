import { Component, inject } from '@angular/core';
import { MovieSearch } from '../movie-search/movie-search';
import { MovieService } from '../services/movie';

@Component({
  imports: [MovieSearch],
  selector: 'app-wishlist',
  styleUrl: './wishlist.css',
  templateUrl: './wishlist.html',
})
export class Wishlist {
  movieService = inject(MovieService);
}
