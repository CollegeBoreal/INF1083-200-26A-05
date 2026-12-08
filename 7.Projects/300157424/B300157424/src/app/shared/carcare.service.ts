import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { Entretien, Parametres, Vehicule } from './modeles'

// Clés de sauvegarde dans le stockage local du téléphone
const CLE_VEHICULES = 'carcare.vehicules'
const CLE_ENTRETIENS = 'carcare.entretiens'
const CLE_PARAMETRES = 'carcare.parametres'

/**
 * Service central de CarCare : garde les véhicules, les entretiens et les
 * paramètres, et les sauvegarde dans ApplicationSettings (stockage local)
 * pour qu'ils restent après la fermeture de l'application.
 */
@Injectable({ providedIn: 'root' })
export class CarCareService {
  vehicules: Vehicule[] = this.lire(CLE_VEHICULES, [])
  entretiens: Entretien[] = this.lire(CLE_ENTRETIENS, [])
  parametres: Parametres = this.lire(CLE_PARAMETRES, {
    proprietaire: 'Madjid',
    intervalleVidange: 5000,
    devise: '$',
  })

  // ---------- Véhicules ----------

  ajouterVehicule(v: Omit<Vehicule, 'id'>): void {
    this.vehicules.push({ ...v, id: Date.now() })
    this.sauver()
  }

  supprimerVehicule(id: number): void {
    this.vehicules = this.vehicules.filter((v) => v.id !== id)
    this.entretiens = this.entretiens.filter((e) => e.vehiculeId !== id)
    this.sauver()
  }

  nomVehicule(id: number): string {
    const v = this.vehicules.find((x) => x.id === id)
    return v ? `${v.marque} ${v.modele}` : '?'
  }

  // Kilométrage actuel = le plus grand entre celui du véhicule et ceux des entretiens
  kmActuel(v: Vehicule): number {
    const kms = this.entretiensDe(v.id).map((e) => e.km)
    return Math.max(v.km, ...kms)
  }

  // Prochaine vidange = dernière vidange (ou km d'ajout) + intervalle
  prochaineVidange(v: Vehicule): number {
    const vidanges = this.entretiensDe(v.id).filter((e) => e.type === 'Vidange')
    const base = vidanges.length ? Math.max(...vidanges.map((e) => e.km)) : v.km
    return base + this.parametres.intervalleVidange
  }

  // ---------- Entretiens ----------

  entretiensDe(vehiculeId: number): Entretien[] {
    return this.entretiens
      .filter((e) => e.vehiculeId === vehiculeId)
      .sort((a, b) => b.date.localeCompare(a.date) || b.km - a.km)
  }

  derniersEntretiens(n: number): Entretien[] {
    return [...this.entretiens].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, n)
  }

  ajouterEntretien(e: Omit<Entretien, 'id'>): void {
    this.entretiens.push({ ...e, id: Date.now() })
    this.sauver()
  }

  supprimerEntretien(id: number): void {
    this.entretiens = this.entretiens.filter((e) => e.id !== id)
    this.sauver()
  }

  // ---------- Dépenses ----------

  total(liste: Entretien[] = this.entretiens): number {
    return liste.reduce((somme, e) => somme + e.cout, 0)
  }

  totalParType(): { type: string; total: number }[] {
    const parType: { [type: string]: number } = {}
    this.entretiens.forEach((e) => (parType[e.type] = (parType[e.type] || 0) + e.cout))
    return Object.keys(parType)
      .map((type) => ({ type, total: parType[type] }))
      .sort((a, b) => b.total - a.total)
  }

  // ---------- Paramètres ----------

  enregistrerParametres(p: Parametres): void {
    this.parametres = { ...p }
    this.sauver()
  }

  reinitialiser(): void {
    this.vehicules = []
    this.entretiens = []
    this.sauver()
  }

  // ---------- Stockage local ----------

  private sauver(): void {
    ApplicationSettings.setString(CLE_VEHICULES, JSON.stringify(this.vehicules))
    ApplicationSettings.setString(CLE_ENTRETIENS, JSON.stringify(this.entretiens))
    ApplicationSettings.setString(CLE_PARAMETRES, JSON.stringify(this.parametres))
  }

  private lire<T>(cle: string, defaut: T): T {
    try {
      const texte = ApplicationSettings.getString(cle)
      return texte ? JSON.parse(texte) : defaut
    } catch (e) {
      return defaut
    }
  }
}
