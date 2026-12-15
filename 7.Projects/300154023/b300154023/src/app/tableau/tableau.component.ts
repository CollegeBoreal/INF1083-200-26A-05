import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { ActivatedRoute } from '@angular/router'

import { KevService } from '../core/services/kev.service'
import { Vulnerabilite } from '../core/models/vulnerabilite'

/** Dashboard: key figures, top vendors and latest additions to the KEV catalog. */
@Component({
  standalone: false,
  selector: 'Tableau',
  templateUrl: './tableau.component.html',
})
export class TableauComponent implements OnInit {
  constructor(
    readonly kev: KevService,
    private router: RouterExtensions,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.kev.charger().subscribe()
  }

  actualiser(): void {
    this.kev.charger(true).subscribe()
  }

  ouvrir(v: Vulnerabilite): void {
    this.router.navigate(['../detail', v.cveID], { relativeTo: this.route })
  }
}
