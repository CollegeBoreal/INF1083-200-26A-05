import { Injectable, signal } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

const CLE = 'cyberveille.favoris'

/** Bookmarked CVE identifiers, saved on the device with ApplicationSettings. */
@Injectable({ providedIn: 'root' })
export class FavorisService {
  readonly ids = signal<string[]>(this.lire())

  estFavori(cveID: string): boolean {
    return this.ids().includes(cveID)
  }

  basculer(cveID: string): boolean {
    const liste = this.ids()
    const nouvelle = liste.includes(cveID) ? liste.filter((id) => id !== cveID) : [cveID, ...liste]
    this.ids.set(nouvelle)
    ApplicationSettings.setString(CLE, JSON.stringify(nouvelle))
    return nouvelle.includes(cveID)
  }

  private lire(): string[] {
    try {
      return JSON.parse(ApplicationSettings.getString(CLE, '[]'))
    } catch {
      return []
    }
  }
}
