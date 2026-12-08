import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Dialogs } from '@nativescript/core'
import { CarCareService } from '../shared/carcare.service'

@Component({
  standalone: false,
  selector: 'Parametres',
  templateUrl: './parametres.component.html',
})
export class ParametresComponent {
  proprietaire = this.data.parametres.proprietaire
  intervalle = String(this.data.parametres.intervalleVidange)
  devise = this.data.parametres.devise
  message = ''

  constructor(public data: CarCareService) {}

  enregistrer(): void {
    const intervalle = parseInt(this.intervalle, 10)
    if (!this.proprietaire.trim() || isNaN(intervalle) || intervalle <= 0) {
      this.message = 'Nom et intervalle de vidange obligatoires'
      return
    }
    this.data.enregistrerParametres({
      proprietaire: this.proprietaire.trim(),
      intervalleVidange: intervalle,
      devise: this.devise.trim() || '$',
    })
    this.message = '✅ Paramètres enregistrés'
  }

  effacer(): void {
    Dialogs.confirm({
      title: 'Tout effacer',
      message: 'Supprimer tous les véhicules et entretiens ? Cette action est définitive.',
      okButtonText: 'Effacer',
      cancelButtonText: 'Annuler',
    }).then((ok) => {
      if (ok) {
        this.data.reinitialiser()
        this.message = 'Toutes les données ont été effacées'
      }
    })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
