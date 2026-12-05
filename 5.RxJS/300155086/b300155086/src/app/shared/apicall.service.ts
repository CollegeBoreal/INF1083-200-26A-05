import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError, from } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Http } from '@nativescript/core';
import { Country } from './country';

@Injectable({
    providedIn: 'root'
})
export class ApicallService {

    constructor(private httpClient: HttpClient) {}

    // Recherche par capitale
    searchCountryByName(name: string): Observable<Country[]> {
        return this.httpClient
            .get<any[]>(
                'https://countries.nexperts.nl/capital/' +
                encodeURIComponent(name)
            )
            .pipe(
                map(data => data.map((c, i) => ({
                    id: i,
                    name: c.name.common,
                    capital: c.capital ? c.capital[0] : ''
                } as Country))),
                catchError(error => {
                    return throwError(() => error);
                })
            );
    }

    // Recherche par continent
    searchByRegion(region: string): Observable<any[]> {

        const url =
            'https://countries.nexperts.nl/region/' +
            encodeURIComponent(region);

        return from(Http.getJSON<any[]>(url)).pipe(
            map(data => data.map(c => ({
                name: c.name.common,
                capital: c.capital?.[0] || 'N/A',
                flag: c.flag || '',
                continents: c.continents || []
            }))),
            catchError(error => {
                console.log('REGION ERROR:', error);
                return throwError(() => error);
            })
        );
    }
}