import { ChangeDetectorRef, Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core'
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular'
import { Page } from '@nativescript/core'

import { Meteo, Pays } from '../../models/pays.model'
import { PaysService, formaterNombre } from '../../services/pays.service'
import { MeteoService } from '../../services/meteo.service'
import { FavorisService } from '../../services/favoris.service'
import { NavBarComponent } from '../../shared/nav-bar.component'

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.component.html',
  imports: [NativeScriptCommonModule, NavBarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AccueilComponent implements OnInit {
  chargement = true
  erreur = ''
  nbPays = 0
  populationTotale = ''
  nbFavoris = 0
  duJour: Pays | null = null
  populationDuJour = ''
  meteo: Meteo | null = null

  constructor(
    private paysService: PaysService,
    private meteoService: MeteoService,
    private favoris: FavorisService,
    private router: RouterExtensions,
    private page: Page,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.charger()
    // met à jour le compteur quand on revient sur la page
    this.page.on('navigatedTo', () => {
      this.nbFavoris = this.favoris.getCodes().length
      this.cdr.markForCheck()
    })
  }

  charger() {
    this.chargement = true
    this.erreur = ''
    this.paysService.getTous().subscribe({
      next: (liste) => {
        this.nbPays = liste.length
        const total = liste.reduce((s, p) => s + p.population, 0)
        this.populationTotale = (total / 1e9).toFixed(2).replace('.', ',') + ' milliard'
        this.nbFavoris = this.favoris.getCodes().length

        // « Pays du jour » : change chaque jour
        const debut = new Date(new Date().getFullYear(), 0, 0).getTime()
        const jour = Math.floor((Date.now() - debut) / 86400000)
        this.duJour = liste[jour % liste.length]
        this.populationDuJour = formaterNombre(this.duJour.population)
        this.chargerMeteo(this.duJour)
        this.chargement = false
        this.cdr.markForCheck()
      },
      error: () => {
        this.erreur = 'Impossible de charger les pays. Vérifie ta connexion Internet.'
        this.chargement = false
        this.cdr.markForCheck()
      },
    })
  }

  private chargerMeteo(p: Pays) {
    if (p.latitude === null || p.longitude === null) return
    this.meteoService.getMeteo(p.latitude, p.longitude).subscribe({
      next: (m) => {
        this.meteo = m
        this.cdr.markForCheck()
      },
      error: () => (this.meteo = null),
    })
  }

  voirFiche() {
    if (this.duJour) {
      this.router.navigate(['/pays', this.duJour.code], { transition: { name: 'slide' } })
    }
  }

  explorer() {
    this.router.navigate(['/pays'], { clearHistory: true, animated: false })
  }
}
