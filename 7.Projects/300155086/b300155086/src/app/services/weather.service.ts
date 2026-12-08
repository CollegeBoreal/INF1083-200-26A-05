import { Icons } from '../models/icons';
import { Injectable, signal } from '@angular/core';
import { Http } from '@nativescript/core';

export interface WeatherData {

  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;

}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  weather = signal<WeatherData | null>(null);

  loading = signal(false);

  error = signal('');
  lastUpdated = signal(0);

  private readonly cacheDuration = 5 * 60 * 1000;
  private apiUrl =
    'https://api.open-meteo.com/v1/forecast' +
    '?latitude=43.6532' +
    '&longitude=-79.3832' +
    '&current=temperature_2m,relative_humidity_2m,' +
    'apparent_temperature,weather_code,wind_speed_10m' +
    '&timezone=America%2FToronto';

  async loadWeather(force: boolean = false): Promise<void> {

    if (this.loading()) return;

    const cacheValid =
      this.weather() !== null &&
      Date.now() - this.lastUpdated() < this.cacheDuration;

    if (!force && cacheValid) {

      console.log('AURA WEATHER: CACHE HIT');

      return;

    }

    this.loading.set(true);
    this.error.set('');

    try {

      console.log('AURA WEATHER: Connecting...');

      const response = await Http.request({

        url: this.apiUrl,

        method: 'GET',

        timeout: 15000,

        headers: {
          'Accept': 'application/json'
        }

      });

      console.log(
        'AURA WEATHER STATUS:',
        response.statusCode
      );

      if (response.statusCode !== 200) {

        throw new Error(
          'HTTP ' + response.statusCode
        );

      }

      const data = response.content.toJSON();

      if (!data || !data.current) {

        throw new Error(
          'Invalid weather response'
        );

      }

      const current = data.current;

      this.weather.set({

        temperature: Math.round(
          current.temperature_2m
        ),

        feelsLike: Math.round(
          current.apparent_temperature
        ),

        humidity:
          current.relative_humidity_2m,

        windSpeed: Math.round(
          current.wind_speed_10m
        ),

        description: this.getDescription(
          current.weather_code
        ),

        icon: this.getIcon(
          current.weather_code
        )

      });
      this.lastUpdated.set(Date.now());
      console.log('AURA WEATHER: SUCCESS');

    } catch (error) {

      this.error.set('Weather unavailable');

      console.log(
        'AURA WEATHER ERROR:',
        String(error)
      );

    } finally {

      this.loading.set(false);

    }

  }

  private getDescription(code: number): string {

    if (code === 0) return 'Clear sky';
    if (code <= 2) return 'Partly cloudy';
    if (code === 3) return 'Overcast';
    if (code <= 48) return 'Foggy';
    if (code <= 57) return 'Drizzle';
    if (code <= 67) return 'Rain';
    if (code <= 77) return 'Snow';
    if (code <= 82) return 'Rain showers';
    if (code <= 86) return 'Snow showers';

    return 'Thunderstorm';

  }

  private getIcon(code: number): string {

    if (code === 0) return Icons['sun'];

    if (code <= 2) return Icons['cloud-sun'];

    if (code === 3) return Icons['cloud'];

    if (code <= 48) return Icons['cloud-fog'];

    if (code <= 57) return Icons['cloud-drizzle'];

    if (code <= 67) return Icons['cloud-rain'];

    if (code <= 77) return Icons['snowflake'];

    if (code <= 82) return Icons['cloud-rain'];

    if (code <= 86) return Icons['snowflake'];

    return Icons['cloud-lightning'];

  }
}