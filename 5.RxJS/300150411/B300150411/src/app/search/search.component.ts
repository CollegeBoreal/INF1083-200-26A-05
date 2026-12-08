
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ApicallService } from '../shared/apicall.service';
import { FavoritesService } from '../shared/favorites.service';
import { Country } from '../shared/country';

@Component({
    standalone: false,
    selector: 'Search',
    templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {

    capital: string = '';
    countries: Country[] = [];
    errorMessage: string = '';
    isLoading: boolean = false;

    constructor(
        private api: ApicallService,
        private favoritesService: FavoritesService
    ) {}

    ngOnInit(): void {}

    searchCapital(): void {
        const query = this.capital.trim();

        if (query.length < 3) {
            this.errorMessage = 'Entrez au moins 3 lettres de la capitale.';
            this.countries = [];
            return;
        }

        this.errorMessage = '';
        this.countries = [];
        this.isLoading = true;

        this.api.searchCountriesByCapital(query).subscribe({
            next: (data: Country[]) => {
                this.countries = data;
                if (data.length === 0) {
                    this.errorMessage = 'Aucun pays trouvé pour cette capitale.';
                }
                this.isLoading = false;
            },
            error: (error: HttpErrorResponse) => {
                this.countries = [];
                this.errorMessage = error.status === 404
                    ? 'Aucun pays trouvé pour cette capitale.'
                    : 'Impossible de joindre le service. Vérifiez Internet et réessayez.';
                this.isLoading = false;
            }
        });
    }

    addFavorite(country: Country): void {
        this.favoritesService.addFavorite(country);
        this.errorMessage = country.name + ' ajouté aux favoris !';
    }
}
