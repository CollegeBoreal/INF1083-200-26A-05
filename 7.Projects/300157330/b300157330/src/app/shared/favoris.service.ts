import { Injectable, signal } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

import { Oeuvre } from './musee.service';

const CLE_FAVORIS = 'galerie-boreale.favoris';

@Injectable({ providedIn: 'root' })
export class FavorisService {
  private readonly liste = signal<Oeuvre[]>(this.lireFavoris());
  readonly oeuvres = this.liste.asReadonly();

  estFavori(id: number): boolean {
    return this.liste().some((oeuvre) => oeuvre.id === id);
  }

  basculer(oeuvre: Oeuvre): void {
    const favoris = this.liste();
    const nouvelleListe = this.estFavori(oeuvre.id)
      ? favoris.filter((element) => element.id !== oeuvre.id)
      : [oeuvre, ...favoris];

    ApplicationSettings.setString(CLE_FAVORIS, JSON.stringify(nouvelleListe));
    this.liste.set(nouvelleListe);
  }

  private lireFavoris(): Oeuvre[] {
    try {
      const donnees: unknown = JSON.parse(
        ApplicationSettings.getString(CLE_FAVORIS, '[]'),
      );
      return Array.isArray(donnees) ? donnees : [];
    } catch {
      return [];
    }
  }
}