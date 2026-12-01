import { ChangeDetectorRef, Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core'
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular'
import { ItemEventData, Page, SearchBar } from '@nativescript/core'

import { Pays } from '../../models/pays.model'
import { PaysService } from '../../services/pays.service'
import { FavorisService } from '../../services/favoris.service'
import { NavBarComponent } from '../../shared/nav-bar.component'

@Component({
  selector: 'app-pays-liste',
  templateUrl: './pays-liste.component.html',
  imports: [NativeScriptCommonModule, NavBarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class PaysListeComponent implements OnInit {
  chargement = true
  erreur = ''
  tous: Pays[] = []
  filtres: Pays[] = []
  recherche = ''
  region = 'Toutes'
  regions = ['Toutes', "Afrique du Nord", "Afrique de l'Ouest", 'Afrique centrale', "Afrique de l'Est", 'Afrique australe']

  constructor(
    public paysService: PaysService,
    public favoris: FavorisService,
    private router: RouterExtensions,
    private page: Page,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.charger()
    // rafraîchit les cœurs ❤️ au retour de la fiche détail
    this.page.on('navigatedTo', () => {
      this.filtres = this.filtres.slice()
      this.cdr.markForCheck()
    })
  }

  charger() {
    this.chargement = true
    this.erreur = ''
    this.paysService.getTous().subscribe({
      next: (liste) => {
        this.tous = liste
        this.filtrer()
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

  onRecherche(args: any) {
    this.recherche = (args.object as SearchBar).text || ''
    this.filtrer()
    this.cdr.markForCheck()
  }

  onEffacer() {
    this.recherche = ''
    this.filtrer()
    this.cdr.markForCheck()
  }

  choisirRegion(r: string) {
    this.region = r
    this.filtrer()
  }

  filtrer() {
    const t = this.recherche.trim().toLowerCase()
    this.filtres = this.tous.filter(
      (p) =>
        (this.region === 'Toutes' || p.sousRegion === this.region) &&
        (!t || p.nom.toLowerCase().indexOf(t) !== -1 || p.capitale.toLowerCase().indexOf(t) !== -1)
    )
  }

  ouvrir(args: any) {
    const p = this.filtres[args.index]
    this.router.navigate(['/pays', p.code], { transition: { name: 'slide' } })
  }
}
