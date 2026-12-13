import { Component, Input } from '@angular/core'

import { Vulnerabilite } from '../core/models/vulnerabilite'

/** One row of a vulnerability list: CVE, vendor/product, date and ransomware badge. */
@Component({
  standalone: false,
  selector: 'VulnItem',
  templateUrl: './vuln-item.component.html',
})
export class VulnItemComponent {
  @Input() vuln: Vulnerabilite
}
