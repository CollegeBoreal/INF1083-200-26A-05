
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Country } from './country';

@Injectable({
    providedIn: 'root'
})
export class ApicallService {

    private readonly apiUrl = 'https://countries.nexperts.nl/capital/';

    constructor(private http: HttpClient) {}

    searchCountriesByCapital(capital: string): Observable<Country[]> {
        const url = this.apiUrl + encodeURIComponent(capital.trim());

        return this.http.get<CountryApiRecord[]>(url).pipe(
            map(records => records.map(record => ({
                id: record.cca3 || record.cca2,
                name: record.name?.common || 'Nom indisponible',
                capital: record.capital?.join(', ') || 'Non disponible',
                region: record.region || 'Non disponible',
                population: record.population || 0,
                flag: record.flags?.png || ''
            }))),
            catchError(error => throwError(() => error))
        );
    }
}

interface CountryApiRecord {
    cca2: string;
    cca3?: string;
    name?: { common?: string };
    capital?: string[];
    region?: string;
    population?: number;
    flags?: { png?: string };
}
