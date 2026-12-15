import { Component, NgZone } from '@angular/core';
import { Http } from '@nativescript/core';
import { defer, map } from 'rxjs';

@Component({
    standalone: false,
    selector: 'Search',
    templateUrl: './search.component.html',
})
export class SearchComponent {

    capital: string = '';
    countries: any[] = [];
    message: string = '';

    constructor(private zone: NgZone) {}

    searchCapital(): void {

        const capital = this.capital.trim().toLowerCase();

        if (!capital) {
            this.message = 'Entrez une capitale';
            return;
        }

        this.message = 'Recherche en cours...';
        this.countries = [];

        defer(() => Http.getJSON<any[]>(
            'https://raw.githubusercontent.com/mledoze/countries/master/countries.json'
        )).pipe(
            map(data => data.filter(country =>
                country.capital?.some((c: string) =>
                    c.toLowerCase() === capital
                )
            ))
        ).subscribe({
            next: (data) => {
                this.zone.run(() => {
                    this.countries = data;
                    this.message = data.length
                        ? 'Pays trouvé'
                        : 'Aucun pays trouvé';

                    console.log(JSON.stringify(data));
                });
            },
            error: () => {
                this.zone.run(() => {
                    this.message = 'Erreur de connexion';
                });
            }
        });
    }
}