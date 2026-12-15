import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, catchError, map, of } from 'rxjs'

import { ScoreEpss } from '../models/vulnerabilite'

interface ReponseEpss {
  data: { cve: string; epss: string; percentile: string; date: string }[]
}

/** Reads the EPSS exploitation probability of a CVE from the FIRST.org public API. */
@Injectable({ providedIn: 'root' })
export class EpssService {
  private readonly url = 'https://api.first.org/data/v1/epss'

  constructor(private http: HttpClient) {}

  score(cveID: string): Observable<ScoreEpss | null> {
    return this.http.get<ReponseEpss>(this.url, { params: { cve: cveID } }).pipe(
      map((r) => {
        const d = r.data?.[0]
        return d ? { cve: d.cve, epss: +d.epss, percentile: +d.percentile, date: d.date } : null
      }),
      catchError(() => of(null)),
    )
  }
}
