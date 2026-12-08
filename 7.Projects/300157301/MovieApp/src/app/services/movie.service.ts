import { Injectable, signal } from '@angular/core';
import { Movie } from './movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  movies = signal<Movie[]>([]);
  favorites = signal<Movie[]>([]);
  loading = signal(false);
  error = signal('');

  loadDemoMovies(): void {
    this.movies.set([
      {
        id: 1,
        title: 'Inception',
        overview: 'Un voleur qui entre dans les rêves doit réaliser une mission complexe.',
        poster_path: null,
        vote_average: 8.8,
        release_date: '2010-07-16'
      },
      {
        id: 2,
        title: 'Interstellar',
        overview: 'Une équipe voyage dans l’espace à la recherche d’un nouvel avenir pour l’humanité.',
        poster_path: null,
        vote_average: 8.7,
        release_date: '2014-11-07'
      },
      {
        id: 3,
        title: 'The Dark Knight',
        overview: 'Batman affronte le Joker, un criminel qui menace Gotham City.',
        poster_path: null,
        vote_average: 9.0,
        release_date: '2008-07-18'
      },
      {
        id: 4,
        title: 'Avatar',
        overview: 'Un ancien marine découvre le monde extraordinaire de Pandora.',
        poster_path: null,
        vote_average: 7.9,
        release_date: '2009-12-18'
      },
      {
        id: 5,
        title: 'Titanic',
        overview: 'Une histoire d’amour se déroule à bord du célèbre paquebot.',
        poster_path: null,
        vote_average: 7.9,
        release_date: '1997-12-19'
      }
    ]);
  }

  searchMovies(query: string): void {
    const search = query.trim().toLowerCase();

    if (!search) {
      this.loadDemoMovies();
      return;
    }

    this.movies.set(
      this.movies().filter(movie =>
        movie.title.toLowerCase().includes(search)
      )
    );
  }

  toggleFavorite(movie: Movie): void {
    const exists = this.favorites().some(item => item.id === movie.id);

    if (exists) {
      this.favorites.update(items =>
        items.filter(item => item.id !== movie.id)
      );
    } else {
      this.favorites.update(items => [...items, movie]);
    }
  }

  isFavorite(movie: Movie): boolean {
    return this.favorites().some(item => item.id === movie.id);
  }
}