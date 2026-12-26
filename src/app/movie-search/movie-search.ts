import { Component, Input } from '@angular/core';
import { DecimalPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie } from '../models/movie';
import { environment } from '../../environments/environment';

// Affiche une grille de films (utilisé pour les résultats de recherche)
@Component({
  imports: [NgFor, NgIf, DecimalPipe, RouterLink],
  selector: 'app-movie-search',
  styleUrl: './movie-search.css',
  templateUrl: './movie-search.html',
})
export class MovieSearch {
  @Input() movies: Movie[] = [];   // films reçus du père
  @Input() emptyText = 'No movie found.';   // message si la liste est vide
  imageUrl = environment.imageUrl;
}
