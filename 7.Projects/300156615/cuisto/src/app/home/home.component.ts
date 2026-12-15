import { ChangeDetectorRef, Component, OnInit } from '@angular/core'

import { Category, MealDetail, MealSummary } from '../shared/meal'
import { MealService } from '../shared/meal.service'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  hero: MealDetail | null = null
  categories: Category[] = []
  selected = ''
  meals: MealSummary[] = []
  loadingHero = true
  loadingMeals = false
  error = ''

  constructor(private api: MealService, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadHero()
    this.api.categories().subscribe({
      next: (list) => {
        this.categories = list
        if (list.length) {
          this.selectCategory(list[0].name)
        }
        this.cd.detectChanges()
      },
      error: (err) => {
        this.error = String(err)
        this.cd.detectChanges()
      },
    })
  }

  /** Catégorie et origine de la recette du jour (sans valeur vide). */
  get heroSub(): string {
    return [this.hero?.category, this.hero?.area].filter((v) => !!v && v.toLowerCase() !== 'unknown').join(' · ')
  }

  /** Charge (ou recharge) la recette du jour au hasard. */
  loadHero(): void {
    this.loadingHero = true
    this.api.random().subscribe({
      next: (meal) => {
        this.hero = meal
        this.loadingHero = false
        this.cd.detectChanges()
      },
      error: (err) => {
        this.error = String(err)
        this.loadingHero = false
        this.cd.detectChanges()
      },
    })
  }

  selectCategory(name: string): void {
    this.selected = name
    this.loadingMeals = true
    this.api.byCategory(name).subscribe({
      next: (list) => {
        this.meals = list
        this.loadingMeals = false
        this.cd.detectChanges()
      },
      error: (err) => {
        this.error = String(err)
        this.loadingMeals = false
        this.cd.detectChanges()
      },
    })
  }
}
