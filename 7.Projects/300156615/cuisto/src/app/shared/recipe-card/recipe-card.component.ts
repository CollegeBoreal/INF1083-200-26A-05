import { Component, Input } from '@angular/core'

import { MealSummary } from '../meal'

@Component({
  standalone: false,
  selector: 'RecipeCard',
  templateUrl: './recipe-card.component.html',
})
export class RecipeCardComponent {
  @Input() meal: MealSummary

  get subtitle(): string {
    const parts = [this.meal?.category, this.meal?.area].filter((p) => !!p)
    return parts.join(' · ')
  }
}
