import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { CarCareService } from '../shared/carcare.service'

@Component({
  standalone: false,
  selector: 'Depenses',
  templateUrl: './depenses.component.html',
})
export class DepensesComponent {
  constructor(public data: CarCareService) {}

  argent(montant: number): string {
    return montant.toFixed(2) + ' ' + this.data.parametres.devise
  }

  moyenne(): number {
    const n = this.data.entretiens.length
    return n ? this.data.total() / n : 0
  }

  // Largeur de la barre : proportionnelle au type le plus cher (max 150)
  largeur(total: number): number {
    const max = Math.max(...this.data.totalParType().map((t) => t.total), 1)
    return Math.max(6, Math.round((total / max) * 150))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
