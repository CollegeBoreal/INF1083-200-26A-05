import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { BehaviorSubject } from 'rxjs'

import { MealDetail, MealSummary, mediumThumb } from './meal'

const KEY = 'cuisto.favoris'

/** Favoris enregistrés sur le téléphone (ApplicationSettings). */
@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private subject = new BehaviorSubject<MealSummary[]>(this.load())

  /** Flux des favoris (se met à jour à chaque ajout ou retrait). */
  readonly favorites$ = this.subject.asObservable()

  isFavorite(id: string): boolean {
    return this.subject.value.some((m) => m.id === id)
  }

  /** Ajoute ou retire une recette. Retourne true si elle est maintenant en favori. */
  toggle(meal: MealDetail | MealSummary): boolean {
    const list = this.subject.value
    if (this.isFavorite(meal.id)) {
      this.save(list.filter((m) => m.id !== meal.id))
      return false
    }
    const summary: MealSummary = {
      id: meal.id,
      name: meal.name,
      thumb: meal.thumb.endsWith('/medium') ? meal.thumb : mediumThumb(meal.thumb),
      category: meal.category,
      area: meal.area,
    }
    this.save([summary, ...list])
    return true
  }

  private save(list: MealSummary[]) {
    ApplicationSettings.setString(KEY, JSON.stringify(list))
    this.subject.next(list)
  }

  private load(): MealSummary[] {
    try {
      return JSON.parse(ApplicationSettings.getString(KEY, '[]'))
    } catch (e) {
      return []
    }
  }
}
