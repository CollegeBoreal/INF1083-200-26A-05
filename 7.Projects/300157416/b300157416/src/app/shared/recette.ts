// Modèles de données de l'API TheMealDB (https://www.themealdb.com)

export interface Categorie {
  id: string
  nom: string
  image: string
  description: string
}

export interface RecetteResume {
  id: string
  nom: string
  image: string
}

export interface Ingredient {
  nom: string
  mesure: string
}

export interface Recette extends RecetteResume {
  categorie: string
  origine: string
  instructions: string
  ingredients: Ingredient[]
  youtube: string
}
