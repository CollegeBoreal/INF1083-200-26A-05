import { ChangeDetectorRef, Component, OnInit } from '@angular/core'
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
  message: string = 'Tape une capitale, puis touche « Search ».'
  chargement = false

  constructor(
    private apiService: ApicallService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {}

  searchCapital() {
    if (!this.name || !this.name.trim()) {
      this.message = '⚠️ Écris le nom d’une capitale.'
      return
    }
    this.chargement = true
    this.message = 'Recherche en cours…'

    // subscribe : on s'abonne à l'Observable et on attend la réponse
    this.apiService.searchCountryByName(this.name.trim()).subscribe({
      next: (data: Country[]) => {
        console.log(data)
        this.countries = data
        this.message = '✅ ' + data.length + ' pays trouvé(s)'
        this.chargement = false
        this.cdr.markForCheck() // met l'écran à jour
      },
      error: (err) => {
        console.log(err)
        this.countries = []
        this.message = '❌ ' + err
        this.chargement = false
        this.cdr.markForCheck()
      },
    })
  }
}
