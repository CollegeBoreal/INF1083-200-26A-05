import { ChangeDetectorRef, Component, NgZone } from '@angular/core'
import { Recette } from '../shared/recette'
import { RecetteService } from '../shared/recette.service'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent {
  texte = ''
  resultats: Recette[] = []
  message = 'Tapez le nom d\'un plat (en anglais), ex. : chicken, pasta, cake'
  readonly suggestions = ['chicken', 'pasta', 'cake', 'soup', 'rice']

  constructor(private recettes: RecetteService, private zone: NgZone, private cd: ChangeDetectorRef) {}

  suggestion(mot: string): void {
    this.texte = mot
    this.rechercher()
  }

  rechercher(): void {
    const t = this.texte.trim()
    if (!t) {
      this.message = '⚠️ Veuillez entrer un nom de plat.'
      this.resultats = []
      return
    }
    this.message = 'Recherche…'
    this.recettes.rechercher(t).subscribe({
      next: (r) => {
        console.log(`Recherche "${t}" : ${r.length} résultat(s)`)
        r.slice(0, 5).forEach((x) => console.log(`  - ${x.nom} | ${x.categorie} | ${x.origine}`))
        this.maj(() => {
          this.resultats = r
          this.message = r.length ? `${r.length} résultat(s) pour « ${t} »` : `Aucune recette trouvée pour « ${t} ».`
        })
      },
      error: (e) => this.maj(() => ((this.resultats = []), (this.message = e))),
    })
  }

  private maj(f: () => void) {
    this.zone.run(() => {
      f()
      this.cd.detectChanges()
    })
  }
}
