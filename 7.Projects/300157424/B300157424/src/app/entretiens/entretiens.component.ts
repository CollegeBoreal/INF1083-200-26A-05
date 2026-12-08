import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ListPicker } from '@nativescript/core'
import { CarCareService } from '../shared/carcare.service'
import { Entretien, TYPES_ENTRETIEN } from '../shared/modeles'

const ICONES: { [type: string]: string } = {
  Vidange: '🛢️',
  Pneus: '🛞',
  Freins: '🛑',
  Carburant: '⛽',
  Lavage: '🧽',
  Autre: '🔧',
}

@Component({
  standalone: false,
  selector: 'Entretiens',
  templateUrl: './entretiens.component.html',
})
export class EntretiensComponent {
  types = TYPES_ENTRETIEN
  indexVehicule = 0
  indexType = 0
  km = ''
  cout = ''
  note = ''
  message = ''

  constructor(public data: CarCareService) {}

  nomsVehicules(): string[] {
    return this.data.vehicules.map((v) => `${v.marque} ${v.modele}`)
  }

  historique(): Entretien[] {
    const v = this.data.vehicules[this.indexVehicule]
    return v ? this.data.entretiensDe(v.id) : []
  }

  icone(type: string): string {
    return ICONES[type] || '🔧'
  }

  changerVehicule(args: any): void {
    this.indexVehicule = (<ListPicker>args.object).selectedIndex
  }

  changerType(args: any): void {
    this.indexType = (<ListPicker>args.object).selectedIndex
  }

  ajouter(): void {
    const v = this.data.vehicules[this.indexVehicule]
    const km = parseInt(this.km, 10)
    const cout = parseFloat(this.cout)
    if (!v || isNaN(km) || isNaN(cout)) {
      this.message = 'Le kilométrage et le coût sont obligatoires'
      return
    }
    this.data.ajouterEntretien({
      vehiculeId: v.id,
      type: this.types[this.indexType],
      date: new Date().toISOString().substring(0, 10),
      km,
      cout,
      note: this.note.trim(),
    })
    console.log(`Entretien ajouté : ${this.types[this.indexType]} sur ${v.marque} ${v.modele}`)
    this.message = `✅ ${this.types[this.indexType]} enregistré(e)`
    this.km = this.cout = this.note = ''
  }

  supprimer(id: number): void {
    this.data.supprimerEntretien(id)
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
