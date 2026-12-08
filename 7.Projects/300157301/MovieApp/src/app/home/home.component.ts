import { Component, NO_ERRORS_SCHEMA, OnInit, inject } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptRouterModule
} from '@nativescript/angular';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'ns-home',
  standalone: true,
  templateUrl: './home.component.html',
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class HomeComponent implements OnInit {
  movieService = inject(MovieService);

  ngOnInit(): void {
    this.movieService.loadDemoMovies();
  }
}