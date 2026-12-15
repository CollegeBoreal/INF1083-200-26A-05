import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule
} from '@nativescript/angular';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'ns-favorites',
  standalone: true,
  templateUrl: './favorites.component.html',
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class FavoritesComponent {
  movieService = inject(MovieService);
}