import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { finalize } from 'rxjs/operators'
import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  name = ''
  countries: Array<Country> = []
  message = 'Tapez une capitale (ex. Ottawa, Paris, Alger)'
  chargement = false

  constructor(
    private apiService: ApicallService,
    private zone: NgZone,             // pour revenir dans la zone Angular
    private cdr: ChangeDetectorRef,   // pour forcer la mise à jour de l'écran
  ) {}

  ngOnInit(): void {}

  searchCapital(): void {
    if (!this.name.trim()) {
      this.message = 'Écrivez une capitale'
      return
    }
    this.chargement = true
    this.message = 'Recherche de ' + this.name + '...'

    // subscribe : on s'abonne à l'Observable pour recevoir le résultat
    this.apiService
      .searchCountryByName(this.name)
      .pipe(finalize(() => this.afficher(() => (this.chargement = false))))
      .subscribe({
        next: (data: Country[]) => {
          console.log('Résultat : ' + data.map((c) => c.name + ' (' + c.capital + ')').join(', '))
          this.afficher(() => {
            this.countries = data
            this.message = data.length + ' pays trouvé(s)'
          })
        },
        error: (err) => {
          console.log('Erreur : ' + err)
          this.afficher(() => {
            this.countries = []
            this.message = 'Erreur : ' + err
          })
        },
      })
  }

  // Exécute la mise à jour dans la zone Angular puis rafraîchit l'écran
  private afficher(miseAJour: () => void): void {
    this.zone.run(() => {
      miseAJour()
      this.cdr.detectChanges()
    })
  }
}
