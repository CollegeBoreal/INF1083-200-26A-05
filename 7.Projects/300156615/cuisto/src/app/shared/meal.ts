// Modèles de données de l'application Cuisto (API TheMealDB)

export interface MealSummary {
  id: string
  name: string
  thumb: string
  category?: string
  area?: string
}

export interface Ingredient {
  name: string
  measure: string
}

export interface MealDetail extends MealSummary {
  instructions: string
  ingredients: Ingredient[]
  tags?: string
}

export interface Category {
  id: string
  name: string
  thumb: string
  description: string
}

/** Image de taille moyenne (plus légère que l'originale). */
export function mediumThumb(url: string): string {
  return url ? url + '/medium' : ''
}

/** Transforme une recette de l'API en résumé pour les listes. */
export function toSummary(m: any, category?: string): MealSummary {
  return {
    id: m.idMeal,
    name: m.strMeal,
    thumb: mediumThumb(m.strMealThumb),
    category: m.strCategory || category,
    area: m.strArea,
  }
}

/** Transforme une recette complète de l'API (ingrédients strIngredient1..20). */
export function toDetail(m: any): MealDetail {
  const ingredients: Ingredient[] = []
  for (let i = 1; i <= 20; i++) {
    const name = (m['strIngredient' + i] || '').trim()
    if (name) {
      ingredients.push({ name, measure: (m['strMeasure' + i] || '').trim() })
    }
  }
  return {
    id: m.idMeal,
    name: m.strMeal,
    thumb: m.strMealThumb,
    category: m.strCategory,
    area: m.strArea,
    instructions: (m.strInstructions || '').trim(),
    ingredients,
    tags: m.strTags || '',
  }
}
