import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { Country } from './country'

/**
 * Service qui appelle l'API des pays.
 * Il retourne un Observable (RxJS) : la réponse arrive plus tard, sans bloquer l'application.
 */
@Injectable({
  providedIn: 'root',
})
export class ApicallService {
  constructor(private httpClient: HttpClient) {}

  searchCountryByName(name: string): Observable<Country[]> {
    return this.httpClient.get<any[]>('https://countries.nexperts.nl/capital/' + name).pipe(
      // map : transforme la réponse brute de l'API en tableau de Country
      map((data: any[]) =>
        data.map(
          (c, i) =>
            ({
              id: i,
              name: c.name.common,
              capital: c.capital ? c.capital[0] : '',
              region: c.subregion || c.region || '',
              flag: c.flags ? c.flags.png : '',
            }) as Country
        )
      ),
      // catchError : si la capitale n'existe pas, on renvoie un message d'erreur
      catchError((error) => { console.log("ERREUR API : " + (error.message || JSON.stringify(error)))
        return throwError(() => 'Capital not found!')
      })
    )
  }
}
