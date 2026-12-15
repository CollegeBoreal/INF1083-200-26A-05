import { Component } from '@angular/core'

@Component({
  selector: 'Browse',
  templateUrl: './browse.component.html',
  standalone: false,
})
export class BrowseComponent {
  previsions = [
    { jour: 'Jeudi', temp: '-2°C', condition: '❄️ Neige', vent: '20 km/h', humidite: '80 %' },
    { jour: 'Vendredi', temp: '1°C', condition: '☁️ Nuageux', vent: '15 km/h', humidite: '70 %' },
    { jour: 'Samedi', temp: '3°C', condition: '☀️ Ensoleillé', vent: '10 km/h', humidite: '60 %' },
  ]
}
