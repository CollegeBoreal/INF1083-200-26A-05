import { Component } from '@angular/core'
import { Utils } from '@nativescript/core'

import { FavorisService } from '../core/services/favoris.service'
import { KevService } from '../core/services/kev.service'

/** About page: purpose of the app, data sources, technologies and author. */
@Component({
  standalone: false,
  selector: 'Apropos',
  templateUrl: './apropos.component.html',
})
export class AproposComponent {
  readonly version = '1.0.0'

  constructor(
    readonly kev: KevService,
    readonly favoris: FavorisService,
  ) {}

  actualiser(): void {
    this.kev.charger(true).subscribe()
  }

  ouvrir(url: string): void {
    Utils.openUrl(url)
  }
}
