import { ChangeDetectorRef, Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular'
import { Utils } from '@nativescript/core'
import { shareText } from '@nativescript/social-share'

import { Meteo, Pays } from '../../models/pays.model'
import { PaysService, formaterNombre } from '../../services/pays.service'
import { MeteoService } from '../../services/meteo.service'
import { FavorisService } from '../../services/favoris.service'

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class DetailComponent implements OnInit {
  pays: Pays | null = null
  population = ''
  estFavori = false
  meteo: Meteo | null = null
  meteoChargement = true
  meteoErreur = false
  erreur = ''

  constructor(
    private route: ActivatedRoute,
    private router: RouterExtensions,
    private paysService: PaysService,
    private meteoService: MeteoService,
    private favoris: FavorisService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const code = this.route.snapshot.params['code']
    this.paysService.getParCode(code).subscribe({
      next: (p) => {
        if (!p) {
          this.erreur = 'Pays introuvable.'
          this.cdr.markForCheck()
          return
        }
        this.pays = p
        this.population = formaterNombre(p.population)
        this.estFavori = this.favoris.estFavori(p.code)
        this.chargerMeteo(p)
        this.cdr.markForCheck()
      },
      error: () => {
        this.erreur = 'Impossible de charger ce pays.'
        this.cdr.markForCheck()
      },
    })
  }

  private chargerMeteo(p: Pays) {
    if (p.latitude === null || p.longitude === null) {
      this.meteoChargement = false
      this.meteoErreur = true
      return
    }
    this.meteoService.getMeteo(p.latitude, p.longitude).subscribe({
      next: (m) => {
        this.meteo = m
        this.meteoChargement = false
        this.cdr.markForCheck()
      },
      error: () => {
        this.meteoErreur = true
        this.meteoChargement = false
        this.cdr.markForCheck()
      },
    })
  }

  basculerFavori() {
    if (this.pays) this.estFavori = this.favoris.basculer(this.pays.code)
  }

  partager() {
    if (!this.pays) return
    const p = this.pays
    let texte = `🌍 ${p.nom} — capitale : ${p.capitale}, ${this.population} habitants.`
    if (this.meteo) texte += ` Météo actuelle à ${p.capitale} : ${this.meteo.temperature} °C ${this.meteo.icone}`
    texte += '\nDécouvert avec AfriGuide 📱'
    shareText(texte, 'Partager ce pays')
  }

  ouvrirCarte() {
    if (this.pays && this.pays.latitude !== null) {
      Utils.openUrl(`https://www.google.com/maps/search/?api=1&query=${this.pays.latitude},${this.pays.longitude}`)
    }
  }

  ouvrirWikipedia() {
    if (this.pays) Utils.openUrl('https://fr.wikipedia.org/wiki/' + encodeURIComponent(this.pays.nom))
  }

  retour() {
    this.router.back()
  }
}
