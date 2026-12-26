import { Component, EventEmitter, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [FontAwesomeModule],
  selector: 'app-search-bar',
  styleUrl: './search-bar.css',
  templateUrl: './search-bar.html',
})
export class SearchBar {
  faSearch = faMagnifyingGlass;

  // F (NB) : le fils search-bar envoie le titre saisi au père movie-list
  @Output() titleEvent = new EventEmitter<string>();

  // E-1 : appelée à chaque frappe (événement input)
  searchMovieByTitle(title: string): void {
    this.titleEvent.emit(title.trim());
  }
}
