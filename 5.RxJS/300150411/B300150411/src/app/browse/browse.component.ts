
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { FavoritesService } from '../shared/favorites.service';
import { Country } from '../shared/country';

@Component({
    standalone: false,
    selector: 'Browse',
    templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit, OnDestroy {

    favorites: Country[] = [];
    private subscription?: Subscription;

    constructor(private favoritesService: FavoritesService) {}

    ngOnInit(): void {
        this.subscription = this.favoritesService.favorites$.subscribe(
            countries => {
                this.favorites = countries;
            }
        );
    }

    removeFavorite(country: Country): void {
        this.favoritesService.removeFavorite(country.id);
    }

    ngOnDestroy(): void {
        this.subscription?.unsubscribe();
    }
}

