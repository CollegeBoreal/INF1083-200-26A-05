import { Component, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'
import { Utils } from '@nativescript/core'

import { NavBarComponent } from '../../shared/nav-bar.component'

@Component({
  selector: 'app-apropos',
  templateUrl: './apropos.component.html',
  imports: [NativeScriptCommonModule, NavBarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AProposComponent {
  sources = [
    { nom: 'API AfriGuide (GitHub)', role: '54 pays : capitales, population, langues, monnaies', url: 'https://github.com/CollegeBoreal/INF1083-200-26A-05/tree/main/7.Projects/300141685/api' },
    { nom: 'Open-Meteo', role: 'Météo en direct des capitales', url: 'https://open-meteo.com' },
    { nom: 'FlagCDN', role: 'Images des drapeaux', url: 'https://flagcdn.com' },
  ]

  ouvrir(url: string) {
    Utils.openUrl(url)
  }
}
