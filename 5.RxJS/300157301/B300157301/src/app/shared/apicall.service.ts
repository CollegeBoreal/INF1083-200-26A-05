
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Country } from './country';

@Injectable({
    providedIn: 'root'
})
export class ApicallService {

    constructor(private httpClient: HttpClient) {}

    searchCountryByName(name: string): Observable<Country[]> {
        return this.httpClient
            .get<any>(
                'https://countries.nexperts.nl/capital/' + name
            )
            .pipe(
                map((data: any) => [{
                    id: 1,
                    name: data.name.common,
                    capital: data.capital ? data.capital[0] : ''
                } as Country]),
                catchError(error => {
                    return throwError(
                        () => 'Capital not found!'
                    );
                })
            );
    }
}
