import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { Categorie, Recette } from '../shared/recette'
import { RecetteService } from '../shared/recette.service'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  recetteDuJour: Recette | null = null
  categories: Categorie[] = []
  message = 'Chargement…'

  constructor(
    private recettes: RecetteService,
    private zone: NgZone,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.nouvelleRecette()
    this.recettes.categories().subscribe({
      next: (c) => {
        console.log(`Catégories : ${c.map((x) => x.nom).join(', ')}`)
        this.maj(() => ((this.categories = c), (this.message = '')))
      },
      error: (e) => this.maj(() => (this.message = e)),
    })
  }

  nouvelleRecette(): void {
    this.recettes.auHasard().subscribe({
      next: (r) => {
        console.log(`Recette du jour : ${r.nom} (${r.origine})`)
        this.maj(() => (this.recetteDuJour = r))
      },
      error: (e) => this.maj(() => (this.message = e)),
    })
  }

  private maj(f: () => void) {
    this.zone.run(() => {
      f()
      this.cd.detectChanges()
    })
  }
}
