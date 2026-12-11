import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { RecetteResume } from '../../shared/recette'
import { RecetteService } from '../../shared/recette.service'

@Component({
  standalone: false,
  selector: 'Categorie',
  templateUrl: './categorie.component.html',
})
export class CategorieComponent implements OnInit {
  nom = ''
  recettes: RecetteResume[] = []
  message = 'Chargement…'

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private service: RecetteService,
    private zone: NgZone,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.nom = this.route.snapshot.params.nom
    this.service.parCategorie(this.nom).subscribe({
      next: (r) => {
        console.log(`Catégorie ${this.nom} : ${r.length} recettes`)
        this.maj(() => ((this.recettes = r), (this.message = `${r.length} recette(s)`)))
      },
      error: (e) => this.maj(() => (this.message = e)),
    })
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }

  private maj(f: () => void) {
    this.zone.run(() => {
      f()
      this.cd.detectChanges()
    })
  }
}
