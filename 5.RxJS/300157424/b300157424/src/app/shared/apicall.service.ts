import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map, tap } from 'rxjs/operators'
import { Country } from './country'

@Injectable({
  providedIn: 'root',
})
export class ApicallService {
  private api = 'https://countries.nexperts.nl/capital/'

  constructor(private httpClient: HttpClient) {}

  // Retourne un Observable : les données arriveront plus tard (asynchrone)
  searchCountryByName(name: string): Observable<Country[]> {
    return this.httpClient.get<any[]>(this.api + encodeURIComponent(name.trim())).pipe(
      // tap : observer le flux sans le modifier
      tap((data) => console.log('Réponse brute : ' + data.length + ' pays')),
      // map : transformer la réponse de l'API en objets Country
      map((data: any[]) =>
        data.map(
          (c, i) =>
            ({
              id: i,
              name: c.name?.common ?? '?',
              capital: c.capital ? c.capital[0] : '',
              region: c.region ?? '',
              population: c.population ?? 0,
              flag: c.flag ?? '',
            }) as Country,
        ),
      ),
      // catchError : remplacer une erreur HTTP par un message clair
      catchError(() => throwError(() => 'Capitale introuvable !')),
    )
  }
}
