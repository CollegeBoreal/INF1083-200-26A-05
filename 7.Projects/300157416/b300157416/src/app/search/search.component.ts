import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core'
import { Subscription } from 'rxjs'
import { FavorisService } from '../shared/favoris.service'
import { RecetteResume } from '../shared/recette'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit, OnDestroy {
  favoris: RecetteResume[] = []
  private abonnement?: Subscription

  constructor(private service: FavorisService, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.abonnement = this.service.favoris$.subscribe((f) => {
      this.favoris = [...f]
      this.cd.detectChanges()
      console.log(`Favoris : ${f.length} recette(s)`)
    })
  }

  retirer(r: RecetteResume): void {
    this.service.basculer(r)
  }

  ngOnDestroy(): void {
    this.abonnement?.unsubscribe()
  }
}
