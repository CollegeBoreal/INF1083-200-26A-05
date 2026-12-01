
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

    name: string = '';
    countries: Country[] = [];
    errorMessage: string = '';

    constructor(
        private api: ApicallService,
        private favoritesService: FavoritesService
    ) {}

    ngOnInit(): void {}

    searchCountry(): void {

        if (!this.name.trim()) {
            this.errorMessage = 'Veuillez entrer le nom d’un pays.';
            this.countries = [];
            return;
        }

        this.errorMessage = '';

        this.api.searchCountryByName(this.name.trim()).subscribe({
            next: (data: Country[]) => {
                this.countries = data;
                if (data.length === 0) {
                    this.errorMessage = 'Aucun pays trouvé.';
                }
            },
            error: () => {
                this.countries = [];
                this.errorMessage = 'Erreur lors de la recherche.';
            }
        });
    }

    addFavorite(country: Country): void {
        this.favoritesService.addFavorite(country);
        this.errorMessage = country.name + ' ajouté aux favoris !';
    }
}
