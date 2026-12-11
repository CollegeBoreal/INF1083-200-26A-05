import { ChangeDetectorRef, Component, OnInit } from '@angular/core'
import { WeatherService } from '../shared/weather.service'

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  standalone: false,
})
export class HomeComponent implements OnInit {
  ville = 'Toronto'
  temperature = '...'
  condition = 'Chargement...'

  constructor(private weather: WeatherService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.weather.chercher(this.ville).subscribe({
      next: (m) => {
        if (!m) return
        this.temperature = Math.round(m.temperature) + '°C'
        this.condition = this.decrire(m.code)
        this.cdr.detectChanges()
      },
      error: () => {
        this.condition = 'Météo indisponible'
        this.cdr.detectChanges()
      },
    })
  }

  decrire(code: number) {
    if (code === 0) return 'Ensoleillé'
    if (code <= 3) return 'Nuageux'
    if (code <= 48) return 'Brouillard'
    if (code <= 67) return 'Pluie'
    if (code <= 77) return 'Neige'
    if (code <= 82) return 'Averses'
    if (code <= 86) return 'Averses de neige'
    return 'Orage'
  }
}
