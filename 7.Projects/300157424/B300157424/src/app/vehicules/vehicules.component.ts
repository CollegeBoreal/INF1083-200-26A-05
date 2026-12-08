import { ChangeDetectorRef, Component, NgZone } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Dialogs } from '@nativescript/core'
import { CarCareService } from '../shared/carcare.service'
import { Vehicule } from '../shared/modeles'
import { VpicService } from '../shared/vpic.service'

@Component({
  standalone: false,
  selector: 'Vehicules',
  templateUrl: './vehicules.component.html',
})
export class VehiculesComponent {
  vin = ''
  marque = ''
  modele = ''
  annee = ''
  km = ''
  modeles: string[] = []
  message = ''
  chargement = false

  constructor(
    public data: CarCareService,
    private vpic: VpicService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef,
  ) {}

  // API : décode le VIN et remplit le formulaire
  decoderVin(): void {
    if (this.vin.trim().length !== 17) {
      this.message = 'Un VIN contient exactement 17 caractères'
      return
    }
    this.chargement = true
    this.message = 'Décodage du VIN...'
    this.vpic.decoderVin(this.vin).subscribe({
      next: (r) =>
        this.afficher(() => {
          this.marque = r.marque
          this.modele = r.modele
          this.annee = r.annee ? String(r.annee) : ''
          this.message = `✅ ${r.marque} ${r.modele} ${r.annee}`
          console.log('VIN décodé : ' + JSON.stringify(r))
        }),
      error: (err) => this.afficher(() => (this.message = '❌ ' + err)),
    })
  }

  // API : charge la liste des modèles de la marque
  chargerModeles(): void {
    if (!this.marque.trim()) {
      this.message = 'Écrivez d\'abord une marque'
      return
    }
    this.chargement = true
    this.message = 'Chargement des modèles...'
    this.vpic.getModeles(this.marque).subscribe({
      next: (liste) =>
        this.afficher(() => {
          this.modeles = liste
          this.message = `${liste.length} modèles trouvés : touchez-en un`
          console.log(`${liste.length} modèles ${this.marque} reçus de l'API`)
        }),
      error: (err) => this.afficher(() => (this.message = '❌ ' + err)),
    })
  }

  choisirModele(args: any): void {
    // args : ItemEventData de NativeScript (index de l'élément touché)
    this.modele = this.modeles[args.index]
    this.modeles = []
    this.message = 'Modèle choisi : ' + this.modele
  }

  ajouter(): void {
    if (!this.marque.trim() || !this.modele.trim()) {
      this.message = 'La marque et le modèle sont obligatoires'
      return
    }
    this.data.ajouterVehicule({
      marque: this.marque.trim(),
      modele: this.modele.trim(),
      annee: parseInt(this.annee, 10) || new Date().getFullYear(),
      km: parseInt(this.km, 10) || 0,
      vin: this.vin.trim().toUpperCase(),
    })
    this.message = `✅ ${this.marque} ${this.modele} ajouté au garage`
    this.vin = this.marque = this.modele = this.annee = this.km = ''
  }

  supprimer(v: Vehicule): void {
    Dialogs.confirm({
      title: 'Supprimer',
      message: `Supprimer ${v.marque} ${v.modele} et tous ses entretiens ?`,
      okButtonText: 'Supprimer',
      cancelButtonText: 'Annuler',
    }).then((ok) => {
      if (ok) {
        this.afficher(() => this.data.supprimerVehicule(v.id))
      }
    })
  }

  // Les réponses HTTP arrivent parfois hors de la zone Angular : on y revient
  private afficher(miseAJour: () => void): void {
    this.zone.run(() => {
      this.chargement = false
      miseAJour()
      this.cdr.detectChanges()
    })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
