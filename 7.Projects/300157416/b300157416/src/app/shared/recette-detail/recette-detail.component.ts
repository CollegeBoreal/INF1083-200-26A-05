import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Utils } from '@nativescript/core'
import { shareText } from '@nativescript/social-share'
import { FavorisService } from '../favoris.service'
import { Recette } from '../recette'
import { RecetteService } from '../recette.service'

@Component({
  standalone: false,
  selector: 'RecetteDetail',
  templateUrl: './recette-detail.component.html',
})
export class RecetteDetailComponent implements OnInit {
  recette: Recette | null = null
  message = 'Chargement…'
  favori = false

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private recettes: RecetteService,
    private favoris: FavorisService,
    private zone: NgZone,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params.id
    this.recettes.parId(id).subscribe({
      next: (r) => {
        console.log(`Recette : ${r.nom} | ${r.categorie} | ${r.origine} | ${r.ingredients.length} ingrédients`)
        this.maj(() => {
          this.recette = r
          this.favori = this.favoris.estFavori(r.id)
          this.message = ''
        })
      },
      error: (e) => this.maj(() => (this.message = e)),
    })
  }

  get ingredientsTexte(): string {
    return (this.recette?.ingredients ?? []).map((i) => `•  ${i.mesure} ${i.nom}`.replace(/\s+/g, ' ')).join('\n')
  }

  basculerFavori(): void {
    if (!this.recette) return
    this.favori = this.favoris.basculer(this.recette)
    console.log(`${this.favori ? 'Ajouté aux' : 'Retiré des'} favoris : ${this.recette.nom}`)
  }

  partager(): void {
    if (!this.recette) return
    const r = this.recette
    shareText(`${r.nom} (${r.origine})\n\nIngrédients :\n${this.ingredientsTexte}\n\nPartagé depuis MiamBoréal 🍲`, `Recette : ${r.nom}`)
  }

  ouvrirVideo(): void {
    if (this.recette?.youtube) Utils.openUrl(this.recette.youtube)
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
