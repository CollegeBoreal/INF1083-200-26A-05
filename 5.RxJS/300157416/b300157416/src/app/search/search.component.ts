import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  name: string = ''

  countries: Array<Country> = []

  message: string = ''

  constructor(
    private apiService: ApicallService,
    private zone: NgZone,
    private changeDetector: ChangeDetectorRef,
  ) {}

  // La réponse HTTP arrive hors de la zone Angular : on met la vue à jour explicitement
  private afficher(countries: Country[], message: string) {
    this.zone.run(() => {
      this.countries = countries
      this.message = message
      this.changeDetector.detectChanges()
    })
  }

  ngOnInit(): void {}

  searchCapital() {
    if (!this.name || !this.name.trim()) {
      this.message = 'Entrez une capitale.'
      this.countries = []
      return
    }

    this.message = 'Recherche…'

    this.apiService.searchCountryByName(this.name).subscribe({
      next: (data: Country[]) => {
        console.log(data)

        // Afficher les champs recherchés sur la console
        console.log(`Recherche : ${this.name}`)
        data.forEach((c) => {
          console.log(`Pays : ${c.name} | Capitale : ${c.capital} | Région : ${c.region} | Population : ${c.population}`)
        })

        this.afficher(data, `${data.length} résultat(s) pour « ${this.name} »`)
      },
      error: (erreur: string) => {
        console.log(`Erreur : ${erreur}`)
        this.afficher([], erreur)
      },
    })
  }
}
