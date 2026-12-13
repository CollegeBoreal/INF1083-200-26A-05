import { HttpClient } from '@angular/common/http'
import { Injectable, computed, signal } from '@angular/core'
import { knownFolders } from '@nativescript/core'
import { Observable, catchError, finalize, from, map, of, shareReplay, tap } from 'rxjs'

import { CatalogueKev, StatFournisseur, Vulnerabilite } from '../models/vulnerabilite'

export type SourceDonnees = 'reseau' | 'cache' | 'aucune'

const URL_KEV = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json'
const FICHIER_CACHE = 'kev-catalogue.json'
const JOUR_MS = 24 * 60 * 60 * 1000

/**
 * Loads the CISA KEV catalog, keeps it in memory as signals and saves a copy
 * on the device so the app still works offline.
 */
@Injectable({ providedIn: 'root' })
export class KevService {
  readonly catalogue = signal<CatalogueKev | null>(null)
  readonly chargement = signal(false)
  readonly erreur = signal('')
  readonly source = signal<SourceDonnees>('aucune')

  /** Vulnerabilities sorted from the most recent addition to the oldest. */
  readonly vulnerabilites = computed<Vulnerabilite[]>(() => {
    const liste = this.catalogue()?.vulnerabilities ?? []
    return [...liste].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded) || b.cveID.localeCompare(a.cveID))
  })

  readonly total = computed(() => this.vulnerabilites().length)
  readonly ajouts30Jours = computed(() => this.compterDepuis(30))
  readonly ajouts7Jours = computed(() => this.compterDepuis(7))
  readonly rancongiciels = computed(
    () => this.vulnerabilites().filter((v) => v.knownRansomwareCampaignUse === 'Known').length,
  )
  readonly derniersAjouts = computed(() => this.vulnerabilites().slice(0, 5))

  readonly topFournisseurs = computed<StatFournisseur[]>(() => {
    const compte = new Map<string, number>()
    for (const v of this.vulnerabilites()) {
      compte.set(v.vendorProject, (compte.get(v.vendorProject) ?? 0) + 1)
    }
    const tries = [...compte.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
    const max = tries.length ? tries[0][1] : 1
    return tries.map(([nom, total]) => ({ nom, total, pourcentage: Math.round((total / max) * 100) }))
  })

  /** Request in progress, shared by every tab so the catalog is downloaded only once. */
  private enCours: Observable<boolean> | null = null

  constructor(private http: HttpClient) {}

  /** Loads the catalog once; pass force = true to download it again. */
  charger(force = false): Observable<boolean> {
    if (this.catalogue() && !force) {
      return of(true)
    }
    if (this.enCours) {
      return this.enCours
    }
    this.chargement.set(true)
    this.erreur.set('')

    this.enCours = this.http.get<CatalogueKev>(URL_KEV).pipe(
      tap((data) => {
        this.catalogue.set(data)
        this.source.set('reseau')
        this.sauvegarderCache(data)
        console.log('KEV : catalogue ' + data.catalogVersion + ' téléchargé (' + data.count + ' vulnérabilités)')
      }),
      map(() => true),
      catchError((err) => {
        console.log('KEV : échec du téléchargement (' + (err?.status ?? '?') + '), lecture du cache')
        return from(this.lireCache()).pipe(
          map((cache) => {
            if (cache) {
              this.catalogue.set(cache)
              this.source.set('cache')
              return true
            }
            this.erreur.set('Impossible de charger le catalogue. Vérifiez la connexion Internet.')
            return false
          }),
        )
      }),
      finalize(() => {
        this.chargement.set(false)
        this.enCours = null
      }),
      shareReplay(1),
    )
    return this.enCours
  }

  trouver(cveID: string): Vulnerabilite | undefined {
    return this.vulnerabilites().find((v) => v.cveID === cveID)
  }

  /** Filters by free text (CVE, vendor, product, name) and optionally ransomware use. */
  rechercher(texte: string, rancongicielSeulement: boolean): Vulnerabilite[] {
    const t = texte.trim().toLowerCase()
    return this.vulnerabilites().filter((v) => {
      if (rancongicielSeulement && v.knownRansomwareCampaignUse !== 'Known') {
        return false
      }
      if (!t) {
        return true
      }
      return (
        v.cveID.toLowerCase().includes(t) ||
        v.vendorProject.toLowerCase().includes(t) ||
        v.product.toLowerCase().includes(t) ||
        v.vulnerabilityName.toLowerCase().includes(t)
      )
    })
  }

  private compterDepuis(jours: number): number {
    const limite = Date.now() - jours * JOUR_MS
    return this.vulnerabilites().filter((v) => new Date(v.dateAdded + 'T00:00:00').getTime() >= limite).length
  }

  private sauvegarderCache(data: CatalogueKev): void {
    knownFolders
      .documents()
      .getFile(FICHIER_CACHE)
      .writeText(JSON.stringify(data))
      .catch((e) => console.log('KEV : cache non enregistré : ' + e))
  }

  private async lireCache(): Promise<CatalogueKev | null> {
    try {
      const dossier = knownFolders.documents()
      if (!dossier.contains(FICHIER_CACHE)) {
        return null
      }
      const texte = await dossier.getFile(FICHIER_CACHE).readText()
      return JSON.parse(texte) as CatalogueKev
    } catch {
      return null
    }
  }
}
