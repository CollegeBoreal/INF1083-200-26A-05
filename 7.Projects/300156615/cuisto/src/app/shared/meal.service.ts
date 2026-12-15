import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map, timeout } from 'rxjs/operators'

import { Category, MealDetail, MealSummary, toDetail, toSummary } from './meal'

// API gratuite TheMealDB (clé de test "1")
const BASE = 'https://www.themealdb.com/api/json/v1/1/'

@Injectable({
  providedIn: 'root',
})
export class MealService {
  constructor(private http: HttpClient) {}

  /** Une recette au hasard (random.php) */
  random(): Observable<MealDetail> {
    return this.http.get<any>(BASE + 'random.php').pipe(
      timeout(15000),
      map((r) => toDetail(r.meals[0])),
      catchError(this.fail('Impossible de charger la recette du jour.'))
    )
  }

  /** Toutes les catégories (categories.php) */
  categories(): Observable<Category[]> {
    return this.http.get<any>(BASE + 'categories.php').pipe(
      timeout(15000),
      map((r) =>
        (r.categories || []).map(
          (c: any) =>
            ({
              id: c.idCategory,
              name: c.strCategory,
              thumb: c.strCategoryThumb,
              description: c.strCategoryDescription,
            }) as Category
        )
      ),
      catchError(this.fail('Impossible de charger les catégories.'))
    )
  }

  /** Recettes d'une catégorie (filter.php?c=) */
  byCategory(name: string): Observable<MealSummary[]> {
    return this.http.get<any>(BASE + 'filter.php?c=' + encodeURIComponent(name)).pipe(
      timeout(15000),
      map((r) => (r.meals || []).map((m: any) => toSummary(m, name))),
      catchError(this.fail('Impossible de charger cette catégorie.'))
    )
  }

  /** Recherche par nom (search.php?s=) */
  search(query: string): Observable<MealSummary[]> {
    return this.http.get<any>(BASE + 'search.php?s=' + encodeURIComponent(query)).pipe(
      timeout(15000),
      map((r) => (r.meals || []).map((m: any) => toSummary(m))),
      catchError(this.fail('La recherche a échoué. Vérifie ta connexion.'))
    )
  }

  /** Détail d'une recette (lookup.php?i=) */
  lookup(id: string): Observable<MealDetail> {
    return this.http.get<any>(BASE + 'lookup.php?i=' + encodeURIComponent(id)).pipe(
      timeout(15000),
      map((r) => {
        if (!r.meals || !r.meals.length) {
          throw new Error('not found')
        }
        return toDetail(r.meals[0])
      }),
      catchError(this.fail('Recette introuvable.'))
    )
  }

  private fail(message: string) {
    return () => throwError(() => message)
  }
}

