import { Component, OnInit, computed, signal } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Utils } from '@nativescript/core'
import { shareText } from '@nativescript/social-share'

import { ScoreEpss, Vulnerabilite } from '../core/models/vulnerabilite'
import { EpssService } from '../core/services/epss.service'
import { FavorisService } from '../core/services/favoris.service'
import { KevService } from '../core/services/kev.service'

/** Full sheet of one vulnerability, with its live EPSS score and actions. */
@Component({
  standalone: false,
  selector: 'Detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {
  readonly vuln = signal<Vulnerabilite | undefined>(undefined)
  readonly epss = signal<ScoreEpss | null>(null)
  readonly epssChargement = signal(true)
  readonly favori = computed(() => {
    const v = this.vuln()
    return !!v && this.favoris.ids().includes(v.cveID)
  })
  readonly liens = computed(() =>
    (this.vuln()?.notes ?? '')
      .split(';')
      .map((l) => l.trim())
      .filter((l) => l.startsWith('http')),
  )

  constructor(
    private route: ActivatedRoute,
    private router: RouterExtensions,
    private kev: KevService,
    private epssService: EpssService,
    private favoris: FavorisService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id']
    this.vuln.set(this.kev.trouver(id))
    this.epssService.score(id).subscribe((score) => {
      this.epss.set(score)
      this.epssChargement.set(false)
    })
  }

  /** EPSS as a percentage with one decimal, e.g. 94.2 %. */
  pourcentage(valeur: number): string {
    return (valeur * 100).toFixed(1).replace('.', ',') + ' %'
  }

  niveauEpss(valeur: number): string {
    if (valeur >= 0.5) return 'critique'
    if (valeur >= 0.1) return 'eleve'
    return 'modere'
  }

  basculerFavori(): void {
    const v = this.vuln()
    if (v) {
      this.favoris.basculer(v.cveID)
    }
  }

  partager(): void {
    const v = this.vuln()
    if (!v) return
    shareText(
      `${v.cveID} — ${v.vulnerabilityName}\n` +
        `${v.vendorProject} ${v.product}\n` +
        `Ajoutée au catalogue KEV de la CISA le ${v.dateAdded}. Échéance de correction : ${v.dueDate}.\n` +
        `https://nvd.nist.gov/vuln/detail/${v.cveID}`,
      'Partager la vulnérabilité',
    )
  }

  ouvrirNvd(): void {
    const v = this.vuln()
    if (v) {
      Utils.openUrl(`https://nvd.nist.gov/vuln/detail/${v.cveID}`)
    }
  }

  ouvrirLien(url: string): void {
    Utils.openUrl(url)
  }

  retour(): void {
    this.router.back()
  }
}
