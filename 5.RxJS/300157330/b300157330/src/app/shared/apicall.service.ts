import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { Country } from './country';

interface CountryResponse {
  name: { common: string };
  capital?: string[];
}

@Injectable({ providedIn: 'root' })
export class ApicallService {
  private readonly http = inject(HttpClient);

  searchCountryByCapital(capital: string): Observable<Country[]> {
    const query = encodeURIComponent(capital.trim());
    const url = `https://countries.nexperts.nl/capital/${query}`;

    return this.http.get<CountryResponse[]>(url).pipe(
      map((countries) =>
        countries.map((country, id) => ({
          id,
          name: country.name.common,
          capital: country.capital?.join(', ') ?? '',
        })),
      ),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 404) {
          return of([]);
        }

        return throwError(() => error);
      }),
    );
  }
}