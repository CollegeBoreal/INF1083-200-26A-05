import { Component, OnInit } from '@angular/core'
import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {

  name: string = ''
  countries: Country[] = []
  errorMessage: string = ''

  constructor(private apiCallService: ApicallService) {}

  ngOnInit(): void {}

  searchCapital(): void {
    this.errorMessage = ''
    this.countries = []

    if (!this.name.trim()) {
      this.errorMessage = 'Veuillez entrer le nom d’une capitale.'
      return
    }

    this.apiCallService.searchCountryByName(this.name.trim()).subscribe({
      next: (data: Country[]) => {
        this.countries = data
      },
      error: (error) => {
        this.errorMessage = 'Capitale introuvable.'
        console.log(error)
      }
    })
  }
}