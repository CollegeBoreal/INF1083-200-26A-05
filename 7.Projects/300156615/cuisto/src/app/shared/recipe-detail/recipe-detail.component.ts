import { ChangeDetectorRef, Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { shareText } from '@nativescript/social-share'

import { FavoritesService } from '../favorites.service'
import { MealDetail } from '../meal'
import { MealService } from '../meal.service'

@Component({
  standalone: false,
  selector: 'RecipeDetail',
  templateUrl: './recipe-detail.component.html',
})
export class RecipeDetailComponent implements OnInit {
  meal: MealDetail | null = null
  loading = true
  error = ''
  favorite = false

  constructor(
    private api: MealService,
    private favorites: FavoritesService,
    private route: ActivatedRoute,
    private router: RouterExtensions,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params.id
    this.api.lookup(id).subscribe({
      next: (meal) => {
        this.meal = meal
        this.favorite = this.favorites.isFavorite(meal.id)
        this.loading = false
        this.cd.detectChanges()
      },
      error: (err) => {
        this.error = String(err)
        this.loading = false
        this.cd.detectChanges()
      },
    })
  }

  onBackTap(): void {
    this.router.back()
  }

  toggleFavorite(): void {
    if (this.meal) {
      this.favorite = this.favorites.toggle(this.meal)
      this.cd.detectChanges()
    }
  }

  share(): void {
    if (!this.meal) {
      return
    }
    const ingredients = this.meal.ingredients.map((i) => `- ${i.measure} ${i.name}`.trim()).join('\n')
    const text = `${this.meal.name}\n\nIngrédients :\n${ingredients}\n\n${this.meal.instructions}`
    try {
      shareText(text, this.meal.name)
    } catch (e) {
      console.log('Partage impossible : ' + e)
    }
  }
}
