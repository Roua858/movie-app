import { Routes } from '@angular/router';
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';
import { Wishlist } from './wishlist/wishlist';

// C : un chemin pour chaque composant
export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MovieList },
  { path: 'movie/:id', component: MovieDetail },   // :id = identifiant du film
  { path: 'wishlist', component: Wishlist },
  { path: '**', redirectTo: 'movies' }              // chemin inconnu -> liste
];
