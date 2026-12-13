import { Component, OnInit, computed, signal } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { ItemEventData } from '@nativescript/core'

import { KevService } from '../core/services/kev.service'

/** Searchable list of the whole KEV catalog. */
@Component({
  standalone: false,
  selector: 'Vulnerabilites',
  templateUrl: './vulnerabilites.component.html',
})
export class VulnerabilitesComponent implements OnInit {
  readonly texte = signal('')
  readonly rancongicielSeulement = signal(false)
  readonly resultats = computed(() => this.kev.rechercher(this.texte(), this.rancongicielSeulement()))

  constructor(
    readonly kev: KevService,
    private router: RouterExtensions,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.kev.charger().subscribe()
  }

  onTexte(args: any): void {
    this.texte.set(args.object.text ?? '')
  }

  /** Android gives the SearchBar focus (and opens the keyboard) as soon as the tab is created. */
  onRechercheChargee(args: any): void {
    const barre = args.object
    if (barre.android) {
      barre.android.clearFocus()
    }
    barre.dismissSoftInput()
  }

  onEffacer(): void {
    this.texte.set('')
  }

  onFiltre(args: any): void {
    this.rancongicielSeulement.set(args.object.checked)
  }

  onItemTap(event: unknown): void {
    const args = event as ItemEventData
    const v = this.resultats()[args.index]
    this.router.navigate(['../detail', v.cveID], { relativeTo: this.route })
  }
}
