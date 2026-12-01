import { Injectable } from '@angular/core'
import { Http } from '@nativescript/core'

// Une ville (résultat de recherche ou favori)
export interface Ville {
  nom: string
  pays: string
  latitude: number
  longitude: number
}

// La météo actuelle d'un endroit
export interface MeteoActuelle {
  temperature: number
  vent: number
  humidite: number
  code: number // code météo WMO (ensoleillé, pluie, etc.)
  estJour: boolean
}

// Un jour de prévision
export interface Jour {
  date: string
  tempMax: number
  tempMin: number
  code: number
}

@Injectable({ providedIn: 'root' })
export class MeteoService {
  // Appelle l'API Open-Meteo pour la météo actuelle + 7 jours
  async meteo(lat: number, lon: number): Promise<{ actuelle: MeteoActuelle; jours: Jour[] }> {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`

    const res = await Http.getJSON<any>(url)

    const actuelle: MeteoActuelle = {
      temperature: Math.round(res.current.temperature_2m),
      vent: Math.round(res.current.wind_speed_10m),
      humidite: res.current.relative_humidity_2m,
      code: res.current.weather_code,
      estJour: res.current.is_day === 1,
    }

    const jours: Jour[] = res.daily.time.map((date: string, i: number) => ({
      date,
      tempMax: Math.round(res.daily.temperature_2m_max[i]),
      tempMin: Math.round(res.daily.temperature_2m_min[i]),
      code: res.daily.weather_code[i],
    }))

    return { actuelle, jours }
  }

  // Cherche une ville par son nom (API de géocodage d'Open-Meteo)
  async chercherVille(nom: string): Promise<Ville[]> {
    const url =
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nom)}` +
      `&count=10&language=fr&format=json`

    const res = await Http.getJSON<any>(url)
    if (!res.results) return []

    return res.results.map((r: any) => ({
      nom: r.name,
      pays: r.country || '',
      latitude: r.latitude,
      longitude: r.longitude,
    }))
  }

  // Transforme un code météo WMO en texte + émoji
  decrire(code: number, estJour = true): { texte: string; emoji: string } {
    if (code === 0) return { texte: 'Ciel dégagé', emoji: estJour ? '☀️' : '🌙' }
    if (code <= 2) return { texte: 'Peu nuageux', emoji: estJour ? '🌤️' : '☁️' }
    if (code === 3) return { texte: 'Couvert', emoji: '☁️' }
    if (code <= 48) return { texte: 'Brouillard', emoji: '🌫️' }
    if (code <= 57) return { texte: 'Bruine', emoji: '🌦️' }
    if (code <= 67) return { texte: 'Pluie', emoji: '🌧️' }
    if (code <= 77) return { texte: 'Neige', emoji: '❄️' }
    if (code <= 82) return { texte: 'Averses', emoji: '🌦️' }
    if (code <= 86) return { texte: 'Averses de neige', emoji: '🌨️' }
    return { texte: 'Orage', emoji: '⛈️' }
  }
}
