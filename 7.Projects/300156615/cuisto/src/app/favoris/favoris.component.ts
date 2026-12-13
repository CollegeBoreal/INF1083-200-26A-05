import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core'
import { Subscription } from 'rxjs'

import { FavoritesService } from '../shared/favorites.service'
import { MealSummary } from '../shared/meal'

@Component({
  standalone: false,
  selector: 'Favoris',
  templateUrl: './favoris.component.html',
})
export class FavorisComponent implements OnInit, OnDestroy {
  favorites: MealSummary[] = []
  private sub: Subscription

  constructor(private service: FavoritesService, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.sub = this.service.favorites$.subscribe((list) => {
      this.favorites = list
      this.cd.detectChanges()
    })
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe()
  }
}
