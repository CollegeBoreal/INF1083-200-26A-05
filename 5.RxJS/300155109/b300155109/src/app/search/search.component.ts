import { Component, OnInit } from '@angular/core'

import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  // Valeur saisie dans le champ texte (liée par ngModel)
  name: string
  // Liste des pays affichée dans le ListView
  countries: Array<Country> = []

  constructor(private apiService: ApicallService) {}

  ngOnInit(): void {}

  // Appelée quand l'utilisateur appuie sur le bouton Search
  searchCapital() {
    this.apiService.searchCountryByName(this.name).subscribe({
      next: (data: Country[]) => {
        console.log(data)
        this.countries = data
      },
      error: (err) => console.log(err),
    })
  }
}
