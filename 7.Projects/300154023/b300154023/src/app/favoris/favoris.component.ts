import { Component, OnInit, computed } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { ItemEventData } from '@nativescript/core'

import { Vulnerabilite } from '../core/models/vulnerabilite'
import { FavorisService } from '../core/services/favoris.service'
import { KevService } from '../core/services/kev.service'

/** Vulnerabilities bookmarked by the user (saved on the device). */
@Component({
  standalone: false,
  selector: 'Favoris',
  templateUrl: './favoris.component.html',
})
export class FavorisComponent implements OnInit {
  readonly liste = computed<Vulnerabilite[]>(() =>
    this.favoris
      .ids()
      .map((id) => this.kev.trouver(id))
      .filter((v): v is Vulnerabilite => !!v),
  )

  constructor(
    readonly kev: KevService,
    private favoris: FavorisService,
    private router: RouterExtensions,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.kev.charger().subscribe()
  }

  onItemTap(event: unknown): void {
    const args = event as ItemEventData
    const v = this.liste()[args.index]
    this.router.navigate(['../detail', v.cveID], { relativeTo: this.route })
  }
}
