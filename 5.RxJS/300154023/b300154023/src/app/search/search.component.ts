import { ChangeDetectorRef, Component, OnInit } from '@angular/core'
import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  name: string
  countries: Array<Country> = []
  message = ''

  constructor(
    private apiService: ApicallService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {}

  searchCapital() {
    if (!this.name || !this.name.trim()) {
      this.countries = []
      this.message = 'Entrez le nom d’une capitale.'
      return
    }

    this.message = 'Recherche…'
    this.apiService.searchCountryByName(this.name).subscribe({
      next: (data: Country[]) => {
        console.log(data)
        console.log(JSON.stringify(data))
        this.countries = data
        this.message = data.length + ' résultat(s) pour « ' + this.name.trim() + ' »'
        // Angular 22 is zoneless by default: mark the view so it refreshes with the HTTP response
        this.cdr.markForCheck()
      },
      error: (err: string) => {
        console.log(err)
        this.countries = []
        this.message = err
        this.cdr.markForCheck()
      },
    })
  }
}
