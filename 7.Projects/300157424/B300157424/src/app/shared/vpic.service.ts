import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'

export interface VinDecode {
  marque: string
  modele: string
  annee: number
}

/**
 * Accès à l'API publique vPIC de la NHTSA (base de données des véhicules
 * vendus en Amérique du Nord). Aucune clé d'API n'est nécessaire.
 */
@Injectable({ providedIn: 'root' })
export class VpicService {
  private api = 'https://vpic.nhtsa.dot.gov/api/vehicles/'

  constructor(private http: HttpClient) {}

  // Liste des modèles d'une marque (ex. toyota -> Corolla, Camry, RAV4...)
  getModeles(marque: string): Observable<string[]> {
    const url = `${this.api}GetModelsForMake/${encodeURIComponent(marque.trim())}?format=json`
    return this.http.get<any>(url).pipe(
      map((rep) => rep.Results.map((r: any) => r.Model_Name as string)),
      map((modeles: string[]) => Array.from(new Set(modeles)).sort()),
      catchError(() => throwError(() => 'Impossible de charger les modèles')),
    )
  }

  // Décode un numéro VIN (17 caractères) : marque, modèle et année
  decoderVin(vin: string): Observable<VinDecode> {
    const url = `${this.api}DecodeVinValues/${encodeURIComponent(vin.trim())}?format=json`
    return this.http.get<any>(url).pipe(
      map((rep) => rep.Results[0]),
      map((r) => {
        if (!r.Make) {
          throw new Error('VIN inconnu')
        }
        return { marque: r.Make, modele: r.Model, annee: parseInt(r.ModelYear, 10) || 0 }
      }),
      catchError(() => throwError(() => 'VIN invalide ou introuvable')),
    )
  }
}
