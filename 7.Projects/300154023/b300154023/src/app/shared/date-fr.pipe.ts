import { Pipe, PipeTransform } from '@angular/core'

const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']

/** Formats an ISO date (2026-12-11) as a short French date (11 déc. 2026). */
@Pipe({ name: 'dateFr', standalone: false })
export class DateFrPipe implements PipeTransform {
  transform(iso: string | null | undefined): string {
    if (!iso) {
      return ''
    }
    const [a, m, j] = iso.substring(0, 10).split('-').map(Number)
    if (!a || !m || !j) {
      return iso
    }
    return `${j} ${MOIS[m - 1]} ${a}`
  }
}
