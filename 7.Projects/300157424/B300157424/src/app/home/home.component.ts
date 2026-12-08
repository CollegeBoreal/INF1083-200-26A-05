import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { CarCareService } from '../shared/carcare.service'
import { Vehicule } from '../shared/modeles'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  constructor(
    public data: CarCareService,
    private router: RouterExtensions,
  ) {}

  argent(montant: number): string {
    return montant.toFixed(0) + ' ' + this.data.parametres.devise
  }

  resteVidange(v: Vehicule): number {
    return this.data.prochaineVidange(v) - this.data.kmActuel(v)
  }

  texteVidange(v: Vehicule): string {
    const reste = this.resteVidange(v)
    return reste <= 0
      ? `⚠️ Vidange en retard de ${-reste} km !`
      : `🛢️ Prochaine vidange à ${this.data.prochaineVidange(v)} km (dans ${reste} km)`
  }

  aller(page: string): void {
    this.router.navigate([page], { transition: { name: 'fade' } })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
