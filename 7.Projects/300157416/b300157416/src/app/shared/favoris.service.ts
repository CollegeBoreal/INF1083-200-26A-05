import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { BehaviorSubject } from 'rxjs'
import { RecetteResume } from './recette'

const CLE = 'miamboreal.favoris'

/**
 * Favoris enregistrés sur le téléphone (ApplicationSettings).
 * Un BehaviorSubject (RxJS) prévient toutes les pages quand la liste change.
 */
@Injectable({ providedIn: 'root' })
export class FavorisService {
  private readonly sujet = new BehaviorSubject<RecetteResume[]>(this.lire())
  readonly favoris$ = this.sujet.asObservable()

  estFavori(id: string): boolean {
    return this.sujet.value.some((r) => r.id === id)
  }

  basculer(recette: RecetteResume): boolean {
    const liste = this.sujet.value
    const nouvelle = this.estFavori(recette.id)
      ? liste.filter((r) => r.id !== recette.id)
      : [{ id: recette.id, nom: recette.nom, image: recette.image }, ...liste]
    ApplicationSettings.setString(CLE, JSON.stringify(nouvelle))
    this.sujet.next(nouvelle)
    return this.estFavori(recette.id)
  }

  private lire(): RecetteResume[] {
    try {
      return JSON.parse(ApplicationSettings.getString(CLE, '[]'))
    } catch {
      return []
    }
  }
}
