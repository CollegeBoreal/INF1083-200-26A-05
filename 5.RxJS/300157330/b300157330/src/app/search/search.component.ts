import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, catchError, map, of, startWith, switchMap } from 'rxjs';

import { ApicallService } from '../shared/apicall.service';
import { Country } from '../shared/country';

interface SearchState {
  countries: Country[];
  message: string;
}

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent {
  private readonly api = inject(ApicallService);
  private readonly searches = new Subject<string>();

  readonly state = signal<SearchState>({ countries: [], message: '' });
  capital = '';

  constructor() {
    this.searches.pipe(
      switchMap((capital) => {
        if (!capital) {
          return of<SearchState>({
            countries: [],
            message: 'Entre le nom d’une capitale.',
          });
        }

        return this.api.searchCountryByCapital(capital).pipe(
          map((countries): SearchState => ({
            countries,
            message: countries.length ? '' : 'Aucun pays trouvé pour cette capitale.',
          })),
          catchError(() => of<SearchState>({
            countries: [],
            message: 'La recherche a échoué. Réessaie dans un instant.',
          })),
          startWith<SearchState>({
            countries: [],
            message: '⏳ Recherche en cours…',
          }),
        );
      }),
      takeUntilDestroyed(),
    ).subscribe((state) => this.state.set(state));
  }

  searchCapital(): void {
    this.searches.next(this.capital.trim());
  }
}