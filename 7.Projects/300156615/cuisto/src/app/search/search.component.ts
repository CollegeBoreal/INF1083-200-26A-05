import { ChangeDetectorRef, Component } from '@angular/core'

import { MealSummary } from '../shared/meal'
import { MealService } from '../shared/meal.service'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent {
  query = ''
  results: MealSummary[] = []
  loading = false
  searched = false
  error = ''

  constructor(private api: MealService, private cd: ChangeDetectorRef) {}

  search(): void {
    const q = (this.query || '').trim()
    if (!q) {
      return
    }
    this.loading = true
    this.error = ''
    this.api.search(q).subscribe({
      next: (list) => {
        this.results = list
        this.searched = true
        this.loading = false
        this.cd.detectChanges()
      },
      error: (err) => {
        this.results = []
        this.error = String(err)
        this.searched = true
        this.loading = false
        this.cd.detectChanges()
      },
    })
  }
}
