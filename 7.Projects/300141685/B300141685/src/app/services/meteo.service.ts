import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

import { Meteo } from '../models/pays.model'

@Injectable({ providedIn: 'root' })
export class MeteoService {
  constructor(private http: HttpClient) {}

  /** API Open-Meteo (gratuite, sans clé) : météo actuelle à une position. */
  getMeteo(latitude: number, longitude: number): Observable<Meteo> {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto'

    return this.http.get<any>(url).pipe(
      map((r) => {
        const c = r.current
        const d = this.decrire(c.weather_code)
        return {
          temperature: Math.round(c.temperature_2m),
          humidite: c.relative_humidity_2m,
          vent: Math.round(c.wind_speed_10m),
          description: d.description,
          icone: d.icone,
        }
      })
    )
  }

  /** Codes météo WMO -> texte français + emoji */
  private decrire(code: number): { description: string; icone: string } {
    if (code === 0) return { description: 'Ciel dégagé', icone: '☀️' }
    if (code <= 2) return { description: 'Peu nuageux', icone: '🌤️' }
    if (code === 3) return { description: 'Couvert', icone: '☁️' }
    if (code <= 48) return { description: 'Brouillard', icone: '🌫️' }
    if (code <= 57) return { description: 'Bruine', icone: '🌦️' }
    if (code <= 67) return { description: 'Pluie', icone: '🌧️' }
    if (code <= 77) return { description: 'Neige', icone: '❄️' }
    if (code <= 82) return { description: 'Averses', icone: '🌦️' }
    return { description: 'Orage', icone: '⛈️' }
  }
}
