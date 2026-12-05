import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

const CLE = 'afriguide_favoris'

/**
 * Favoris enregistrés localement sur le téléphone (ApplicationSettings).
 * Les données restent après la fermeture de l'application.
 */
@Injectable({ providedIn: 'root' })
export class FavorisService {
  getCodes(): string[] {
    try {
      return JSON.parse(ApplicationSettings.getString(CLE, '[]'))
    } catch (e) {
      return []
    }
  }

  estFavori(code: string): boolean {
    return this.getCodes().indexOf(code) !== -1
  }

  /** Ajoute ou retire le pays. Retourne true s'il est maintenant favori. */
  basculer(code: string): boolean {
    const codes = this.getCodes()
    const i = codes.indexOf(code)
    if (i === -1) {
      codes.push(code)
    } else {
      codes.splice(i, 1)
    }
    ApplicationSettings.setString(CLE, JSON.stringify(codes))
    return i === -1
  }
}
