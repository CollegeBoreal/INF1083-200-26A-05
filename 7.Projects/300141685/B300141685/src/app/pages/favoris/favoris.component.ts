import { ChangeDetectorRef, Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core'
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular'
import { Page } from '@nativescript/core'

import { Pays } from '../../models/pays.model'
import { PaysService } from '../../services/pays.service'
import { FavorisService } from '../../services/favoris.service'
import { NavBarComponent } from '../../shared/nav-bar.component'

@Component({
  selector: 'app-favoris',
  templateUrl: './favoris.component.html',
  imports: [NativeScriptCommonModule, NavBarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FavorisComponent implements OnInit {
  chargement = true
  liste: Pays[] = []

  constructor(
    private paysService: PaysService,
    private favoris: FavorisService,
    private router: RouterExtensions,
    private page: Page,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // recharge à chaque affichage (ex. retour depuis une fiche)
    this.page.on('navigatedTo', () => this.charger())
    this.charger()
  }

  charger() {
    const codes = this.favoris.getCodes()
    this.paysService.getTous().subscribe({
      next: (tous) => {
        this.liste = tous.filter((p) => codes.indexOf(p.code) !== -1)
        this.chargement = false
        this.cdr.markForCheck()
      },
      error: () => {
        this.chargement = false
        this.cdr.markForCheck()
      },
    })
  }

  ouvrir(p: Pays) {
    this.router.navigate(['/pays', p.code], { transition: { name: 'slide' } })
  }

  retirer(p: Pays) {
    this.favoris.basculer(p.code)
    this.liste = this.liste.filter((x) => x.code !== p.code)
  }

  explorer() {
    this.router.navigate(['/pays'], { clearHistory: true, animated: false })
  }
}
