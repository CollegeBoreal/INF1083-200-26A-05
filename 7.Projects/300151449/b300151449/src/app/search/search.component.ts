import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { MeteoService, Ville } from '../shared/meteo.service'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  recherche = ''
  resultats: Ville[] = []
  favoris: Ville[] = []
  chargement = false
  message = ''

  constructor(public meteo: MeteoService, private zone: NgZone, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.chargerFavoris()
  }

  // Cherche la ville tapée via l'API
  async chercher(): Promise<void> {
    if (!this.recherche.trim()) return
    this.chargement = true
    this.message = ''
    try {
      const villes = await this.meteo.chercherVille(this.recherche)
      this.zone.run(() => {
        this.resultats = villes
        if (villes.length === 0) this.message = 'Aucune ville trouvée.'
        this.chargement = false
      })
      this.cd.detectChanges()
    } catch (e) {
      this.zone.run(() => {
        this.message = 'Erreur de recherche.'
        this.chargement = false
      })
    }
  }

  // Ajoute une ville aux favoris (sauvegardée sur le téléphone)
  ajouter(v: Ville): void {
    if (this.favoris.find((f) => f.nom === v.nom && f.pays === v.pays)) {
      this.message = v.nom + ' est déjà dans les favoris.'
      return
    }
    this.favoris.push(v)
    this.sauvegarder()
    this.message = v.nom + ' ajoutée aux favoris.'
    this.cd.detectChanges()
  }

  retirer(v: Ville): void {
    this.favoris = this.favoris.filter((f) => !(f.nom === v.nom && f.pays === v.pays))
    this.sauvegarder()
    this.cd.detectChanges()
  }

  // Sauvegarde les favoris en JSON sur le téléphone
  private sauvegarder(): void {
    ApplicationSettings.setString('favoris', JSON.stringify(this.favoris))
  }

  private chargerFavoris(): void {
    const data = ApplicationSettings.getString('favoris', '[]')
    this.favoris = JSON.parse(data)
  }
}
