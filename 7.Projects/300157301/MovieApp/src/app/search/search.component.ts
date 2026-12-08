import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  NativeScriptRouterModule
} from '@nativescript/angular';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'ns-search',
  standalone: true,
  templateUrl: './search.component.html',
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    NativeScriptRouterModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class SearchComponent {
  movieService = inject(MovieService);
  searchText = '';

  search(): void {
    this.searchText = this.searchText.trim();
    this.movieService.loadDemoMovies();
    this.movieService.searchMovies(this.searchText);
  }
}