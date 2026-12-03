import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, of } from 'rxjs'
import { catchError, map, shareReplay, timeout } from 'rxjs/operators'

import { Pays, PaysJson } from '../models/pays.model'
import { PAYS_AFRIQUE } from '../data/pays-afrique.data'

/**
 * API REST (JSON) des 54 pays d'Afrique, hébergée sur GitHub
 * dans le dossier api/ de ce projet.
 */
export const API_PAYS =
  'https://raw.githubusercontent.com/CollegeBoreal/INF1083-200-26A-05/main/7.Projects/300141685/api/pays-afrique.json'

/** API d'images des drapeaux (gratuite, sans clé). */
const API_DRAPEAUX = 'https://flagcdn.com/w320/'

@Injectable({ providedIn: 'root' })
export class PaysService {
  /** true = données reçues de l'API en ligne, false = copie locale (hors ligne) */
  enLigne = true

  /** Cache : l'API n'est appelée qu'une seule fois. */
  private cache$: Observable<Pays[]> | null = null

  constructor(private http: HttpClient) {}

  getTous(): Observable<Pays[]> {
    if (!this.cache$) {
      this.cache$ = this.http.get<PaysJson[]>(API_PAYS).pipe(
        timeout(8000),
        map((liste) => {
          this.enLigne = true
          return liste
        }),
        // Pas d'Internet ou API indisponible : on utilise la copie locale
        catchError(() => {
          this.enLigne = false
          return of(PAYS_AFRIQUE)
        }),
        map((liste) =>
          liste.map((p) => this.convertir(p)).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
        ),
        shareReplay(1)
      )
    }
    return this.cache$
  }

  getParCode(code: string): Observable<Pays | undefined> {
    return this.getTous().pipe(map((liste) => liste.find((p) => p.code === code)))
  }

  private convertir(p: PaysJson): Pays {
    return {
      code: p.code,
      nom: p.nom,
      nomOfficiel: p.nomOfficiel,
      capitale: p.capitale,
      latitude: p.latitude,
      longitude: p.longitude,
      population: p.population,
      drapeau: API_DRAPEAUX + p.code2 + '.png',
      sousRegion: p.sousRegion,
      langues: p.langues,
      monnaies: p.monnaies,
    }
  }
}

/** 12345678 -> "12 345 678" */
export function formaterNombre(n: number): string {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
