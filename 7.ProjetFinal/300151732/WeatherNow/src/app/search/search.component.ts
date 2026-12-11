import { ChangeDetectorRef, Component } from '@angular/core'
import { WeatherService } from '../shared/weather.service'

@Component({
  selector: 'Search',
  templateUrl: './search.component.html',
  standalone: false,
})
export class SearchComponent {
  ville = ''
  meteo: any = null
  message = ''

  constructor(private weather: WeatherService, private cdr: ChangeDetectorRef) {}

  rechercher() {
    if (!this.ville.trim()) return
    this.meteo = null
    this.message = 'Chargement...'
    this.cdr.detectChanges()

    this.weather.chercher(this.ville.trim()).subscribe({
      next: (m) => {
        console.log('METEO', JSON.stringify(m))
        this.meteo = m
        this.message = m ? '' : 'Ville introuvable'
        this.cdr.detectChanges()
      },
      error: (e) => {
        console.log('ERREUR METEO', e.status, e.message)
        this.message = 'Erreur de connexion'
        this.cdr.detectChanges()
      },
    })
  }
}