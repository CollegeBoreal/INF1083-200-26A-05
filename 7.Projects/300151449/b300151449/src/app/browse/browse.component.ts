import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core'
import { MeteoService, Jour } from '../shared/meteo.service'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  // Toronto par défaut (comme l'onglet Aujourd'hui)
  ville = 'Toronto'
  latitude = 43.7001
  longitude = -79.4163

  jours: Jour[] = []
  chargement = true
  erreur = ''

  constructor(public meteo: MeteoService, private zone: NgZone, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.charger()
  }

  async charger(): Promise<void> {
    this.chargement = true
    this.erreur = ''
    try {
      const data = await this.meteo.meteo(this.latitude, this.longitude)
      this.zone.run(() => {
        this.jours = data.jours
        this.chargement = false
      })
      this.cd.detectChanges()
    } catch (e) {
      this.zone.run(() => {
        this.erreur = 'Impossible de charger les prévisions.'
        this.chargement = false
      })
    }
  }

  descJour(j: Jour) {
    return this.meteo.decrire(j.code)
  }

  nomJour(date: string): string {
    const jours = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
    return jours[new Date(date).getDay()]
  }

  dateCourte(date: string): string {
    const d = new Date(date)
    return d.getDate() + '/' + (d.getMonth() + 1)
  }
}
