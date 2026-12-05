/** Format d'un pays dans l'API JSON (api/pays-afrique.json). */
export interface PaysJson {
  code: string // code ISO à 3 lettres (ex. GIN)
  code2: string // code ISO à 2 lettres (ex. gn), sert pour le drapeau
  nom: string
  nomOfficiel: string
  capitale: string
  latitude: number // position de la capitale
  longitude: number
  population: number
  sousRegion: string
  langues: string[]
  monnaies: string[]
}

/** Un pays tel qu'utilisé dans l'application (avec l'URL du drapeau). */
export interface Pays {
  code: string
  nom: string
  nomOfficiel: string
  capitale: string
  latitude: number | null
  longitude: number | null
  population: number
  drapeau: string // URL de l'image du drapeau
  sousRegion: string
  langues: string[]
  monnaies: string[]
}

/** Météo actuelle d'une capitale (API Open-Meteo). */
export interface Meteo {
  temperature: number
  humidite: number
  vent: number
  description: string
  icone: string
}
