import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core'
import { MeteoService, MeteoActuelle, Jour } from '../shared/meteo.service'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  // Ville par défaut : Toronto
  ville = 'Toronto'
  latitude = 43.7001
  longitude = -79.4163

  actuelle: MeteoActuelle = null
  troisJours: Jour[] = []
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
      // On remet à jour l'affichage dans la zone Angular
      this.zone.run(() => {
        this.actuelle = data.actuelle
        this.troisJours = data.jours.slice(0, 3)
        this.chargement = false
      })
      this.cd.detectChanges()
    } catch (e) {
      this.zone.run(() => {
        this.erreur = 'Impossible de charger la météo. Vérifie ta connexion.'
        this.chargement = false
      })
    }
  }

  get description() {
    if (!this.actuelle) return { texte: '', emoji: '' }
    return this.meteo.decrire(this.actuelle.code, this.actuelle.estJour)
  }

  descJour(j: Jour) {
    return this.meteo.decrire(j.code)
  }

  nomJour(date: string): string {
    const jours = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
    return jours[new Date(date).getDay()]
  }
}
