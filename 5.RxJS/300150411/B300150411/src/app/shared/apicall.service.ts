
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Country } from './country';

@Injectable({
    providedIn: 'root'
})
export class ApicallService {

    private apiUrl = 'https://countries.dev/name/';

    constructor(private http: HttpClient) {}

    searchCountryByName(name: string): Observable<Country[]> {

        const url = this.apiUrl + encodeURIComponent(name);

        return this.http.get<any>(url).pipe(

            map(data => [{
                id: data.alpha2Code,
                name: data.name || 'Inconnu',
                capital: data.capital || 'Non disponible',
                region: data.region || 'Non disponible',
                population: data.population || 0,
                flag: data.flag || ''
            } as Country]),

            catchError(error => {
                console.log('Erreur API:', error);
                return throwError(() => error);
            })
        );
    }
}
