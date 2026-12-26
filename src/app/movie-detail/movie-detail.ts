import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe, DecimalPipe, NgIf } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { MovieService } from '../services/movie';
import { Movie } from '../models/movie';
import { environment } from '../../environments/environment';

@Component({
  imports: [NgIf, DatePipe, DecimalPipe, FontAwesomeModule],
  selector: 'app-movie-detail',
  styleUrl: './movie-detail.css',
  templateUrl: './movie-detail.html',
})
export class MovieDetail implements OnInit {
  private route = inject(ActivatedRoute);
  movieService = inject(MovieService);

  movie = signal<Movie | null>(null);
  imageUrl = environment.imageUrl;
  backdropUrl = environment.backdropUrl;
  faHeart = faHeart;

  ngOnInit(): void {
    // G : on lit l'id dans l'URL (movie/:id) puis on appelle getMovieById
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.movieService.getMovieById(id).subscribe(movie => this.movie.set(movie));
    });
  }
}
