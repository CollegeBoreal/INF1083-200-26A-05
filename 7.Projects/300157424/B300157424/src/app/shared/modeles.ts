// Les types de données de CarCare

export interface Vehicule {
  id: number
  marque: string
  modele: string
  annee: number
  km: number
  vin: string
}

export interface Entretien {
  id: number
  vehiculeId: number
  type: string
  date: string // AAAA-MM-JJ
  km: number
  cout: number
  note: string
}

export interface Parametres {
  proprietaire: string
  intervalleVidange: number // en km
  devise: string
}

export const TYPES_ENTRETIEN = ['Vidange', 'Pneus', 'Freins', 'Carburant', 'Lavage', 'Autre']
