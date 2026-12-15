/** One entry of the CISA Known Exploited Vulnerabilities (KEV) catalog. */
export interface Vulnerabilite {
  cveID: string
  vendorProject: string
  product: string
  vulnerabilityName: string
  dateAdded: string
  shortDescription: string
  requiredAction: string
  dueDate: string
  knownRansomwareCampaignUse: 'Known' | 'Unknown'
  notes: string
  cwes: string[]
}

/** Root object of the KEV JSON feed. */
export interface CatalogueKev {
  title: string
  catalogVersion: string
  dateReleased: string
  count: number
  vulnerabilities: Vulnerabilite[]
}

/** Exploit Prediction Scoring System (FIRST.org) score for one CVE. */
export interface ScoreEpss {
  cve: string
  epss: number
  percentile: number
  date: string
}

/** Count of vulnerabilities for one vendor, used by the dashboard chart. */
export interface StatFournisseur {
  nom: string
  total: number
  pourcentage: number
}
