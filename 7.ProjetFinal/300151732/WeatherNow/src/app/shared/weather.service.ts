import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { of } from 'rxjs'
import { map, switchMap } from 'rxjs/operators'

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  chercher(ville: string) {
    const geo = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`

    return this.http.get<any>(geo).pipe(
      switchMap((g) => {
        const lieu = g.results?.[0]
        if (!lieu) return of(null)

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lieu.latitude}&longitude=${lieu.longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`
        return this.http.get<any>(url).pipe(
          map((m) => ({
            ville: lieu.name,
            temperature: m.current.temperature_2m,
            vent: m.current.wind_speed_10m,
            humidite: m.current.relative_humidity_2m,
            code: m.current.weather_code,
          }))
        )
      })
    )
  }
}
