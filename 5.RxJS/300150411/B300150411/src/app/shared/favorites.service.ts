
import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { BehaviorSubject } from 'rxjs';
import { Country } from './country';

@Injectable({
    providedIn: 'root'
})
export class FavoritesService {

    private storageKey = 'world_explorer_favorites';

    private loadFavorites(): Country[] {
        const saved = ApplicationSettings.getString(this.storageKey, '[]');

        try {
            return JSON.parse(saved) as Country[];
        } catch {
            return [];
        }
    }

    private favoritesSubject =
        new BehaviorSubject<Country[]>(this.loadFavorites());

    favorites$ = this.favoritesSubject.asObservable();

    getFavorites(): Country[] {
        return this.favoritesSubject.value;
    }

    addFavorite(country: Country): void {
        const favorites = this.getFavorites();

        const exists = favorites.some(item => item.id === country.id);

        if (!exists) {
            favorites.push(country);
            this.save(favorites);
        }
    }

    removeFavorite(id: string): void {
        const favorites = this.getFavorites().filter(
            item => item.id !== id
        );

        this.save(favorites);
    }

    isFavorite(id: string): boolean {
        return this.getFavorites().some(item => item.id === id);
    }

    private save(favorites: Country[]): void {
        ApplicationSettings.setString(
            this.storageKey,
            JSON.stringify(favorites)
        );

        this.favoritesSubject.next(favorites);
    }
}
