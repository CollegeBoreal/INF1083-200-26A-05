import { HttpClient } from '@angular/common/http';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { Component, NO_ERRORS_SCHEMA, OnInit, inject, signal } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { finalize, timeout } from 'rxjs';

interface Forecast {
  current: { temperature_2m: number; relative_humidity_2m: number; wind_speed_10m: number };
  daily: { time: string[]; temperature_2m_min: number[]; temperature_2m_max: number[] };
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {
  private readonly http = inject(HttpClient);
  readonly cities = [
    { name: 'Toronto', latitude: 43.6532, longitude: -79.3832 },
    { name: 'Montréal', latitude: 45.5019, longitude: -73.5674 },
    { name: 'Béjaïa', latitude: 36.75, longitude: 5.07 },
  ];
  readonly cityIndex = signal(0);
  readonly loading = signal(false);
  readonly data = signal<Forecast | null>(null);
  readonly error = signal('');

  ngOnInit(): void {
    const saved = ApplicationSettings.getNumber('preferredCity', 0);
    this.cityIndex.set(this.cities[saved] ? saved : 0);
    this.refresh();
  }

  chooseCity(index: number): void {
    if (this.loading() || index === this.cityIndex() || !this.cities[index]) return;
    this.cityIndex.set(index);
    ApplicationSettings.setNumber('preferredCity', index);
    this.refresh();
  }

  refresh(): void {
    if (this.loading()) return;
    const { latitude, longitude } = this.cities[this.cityIndex()];
    this.loading.set(true);
    this.error.set('');
    this.data.set(null);
    this.http.get<Forecast>('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude, longitude,
        current: 'temperature_2m,relative_humidity_2m,wind_speed_10m',
        daily: 'temperature_2m_min,temperature_2m_max',
        forecast_days: 5,
        timezone: 'auto',
      },
    }).pipe(
      timeout(12000),
      finalize(() => this.loading.set(false)),
    ).subscribe({
      next: forecast => this.data.set(forecast),
      error: () => this.error.set('Météo indisponible. Vérifie ta connexion et réessaie.'),
    });
  }
}
