import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { Categorie, Ingredient, Recette, RecetteResume } from './recette'

const API = 'https://www.themealdb.com/api/json/v1/1'

@Injectable({ providedIn: 'root' })
export class RecetteService {
  constructor(private http: HttpClient) {}

  /** Recette au hasard (page Accueil) */
  auHasard(): Observable<Recette> {
    return this.http.get<any>(`${API}/random.php`).pipe(
      map((r) => this.versRecette(r.meals[0])),
      catchError(() => throwError(() => 'Impossible de charger une recette.')),
    )
  }

  /** Liste des catégories (page Accueil) */
  categories(): Observable<Categorie[]> {
    return this.http.get<any>(`${API}/categories.php`).pipe(
      map((r) =>
        (r.categories ?? []).map((c: any) => ({
          id: c.idCategory,
          nom: c.strCategory,
          image: c.strCategoryThumb,
          description: c.strCategoryDescription,
        })),
      ),
      catchError(() => throwError(() => 'Impossible de charger les catégories.')),
    )
  }

  /** Recettes d'une catégorie */
  parCategorie(nom: string): Observable<RecetteResume[]> {
    return this.http.get<any>(`${API}/filter.php?c=${encodeURIComponent(nom)}`).pipe(
      map((r) => (r.meals ?? []).map((m: any) => this.versResume(m))),
      catchError(() => throwError(() => 'Impossible de charger cette catégorie.')),
    )
  }

  /** Recherche par nom (page Recherche) */
  rechercher(texte: string): Observable<Recette[]> {
    return this.http.get<any>(`${API}/search.php?s=${encodeURIComponent(texte.trim())}`).pipe(
      map((r) => (r.meals ?? []).map((m: any) => this.versRecette(m))),
      catchError(() => throwError(() => 'La recherche a échoué.')),
    )
  }

  /** Détail d'une recette */
  parId(id: string): Observable<Recette> {
    return this.http.get<any>(`${API}/lookup.php?i=${encodeURIComponent(id)}`).pipe(
      map((r) => {
        if (!r.meals) throw 'introuvable'
        return this.versRecette(r.meals[0])
      }),
      catchError(() => throwError(() => 'Recette introuvable.')),
    )
  }

  private versResume(m: any): RecetteResume {
    return { id: m.idMeal, nom: m.strMeal, image: m.strMealThumb }
  }

  private versRecette(m: any): Recette {
    const ingredients: Ingredient[] = []
    for (let i = 1; i <= 20; i++) {
      const nom = (m[`strIngredient${i}`] ?? '').trim()
      if (nom) ingredients.push({ nom, mesure: (m[`strMeasure${i}`] ?? '').trim() })
    }
    return {
      ...this.versResume(m),
      categorie: m.strCategory ?? '',
      origine: m.strArea ?? '',
      instructions: (m.strInstructions ?? '').replace(/\r\n/g, '\n').trim(),
      ingredients,
      youtube: m.strYoutube ?? '',
    }
  }
}
