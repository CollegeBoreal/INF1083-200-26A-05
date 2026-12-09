import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Pays {
  nom: string;
  capitale: string;
  region: string;
  population: number;
}

const PAYS_SECOURS: Pays[] = [
  { nom: 'Canada', capitale: 'Ottawa', region: 'Americas', population: 40097761 },
  { nom: 'France', capitale: 'Paris', region: 'Europe', population: 68373433 },
  { nom: 'Japan', capitale: 'Tokyo', region: 'Asia', population: 124516650 },
  { nom: 'Algeria', capitale: 'Algiers', region: 'Africa', population: 46164219 },
  { nom: 'Brazil', capitale: 'Brasília', region: 'Americas', population: 216422446 },
];

@Injectable({ providedIn: 'root' })
export class CountrySearchService {
  private readonly apiUrl = 'https://restcountries.com/v3.1/name/';

  constructor(private http: HttpClient) {}

  rechercherPays(terme: string): Observable<Pays[]> {
    const propre = (terme || '').trim();
    if (!propre) {
      return of([]);
    }

    return this.http.get<any[]>(`${this.apiUrl}${encodeURIComponent(propre)}`).pipe(
      map((items) =>
        (items || []).slice(0, 10).map((item) => ({
          nom: item?.name?.common ?? 'Inconnu',
          capitale: Array.isArray(item?.capital) && item.capital.length ? item.capital[0] : 'N/A',
          region: item?.region ?? 'N/A',
          population: item?.population ?? 0,
        }))
      ),
      catchError(() =>
        of(
          PAYS_SECOURS.filter((p) =>
            p.nom.toLowerCase().includes(propre.toLowerCase())
          )
        )
      )
    );
  }
}
