import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { FavorisService } from '../shared/favoris.service';
import { MuseeService, Oeuvre } from '../shared/musee.service';

interface EtatRecherche {
  oeuvres: Oeuvre[];
  message: string;
}

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent {
  private readonly musee = inject(MuseeService);
  private readonly recherches = new Subject<string>();
  readonly favoris = inject(FavorisService);

  readonly resultat = signal<EtatRecherche>({
    oeuvres: [],
    message: 'Essaie un mot-clé comme Monet ou landscape.',
  });
  motCle = '';

  constructor() {
    this.recherches.pipe(
      switchMap((motCle) => {
        if (!motCle) {
          return of<EtatRecherche>({
            oeuvres: [],
            message: 'Entre un mot-clé pour commencer.',
          });
        }

        return this.musee.rechercher(motCle).pipe(
          map((oeuvres): EtatRecherche => ({
            oeuvres,
            message: oeuvres.length ? '' : 'Aucune œuvre trouvée.',
          })),
          catchError(() => of<EtatRecherche>({
            oeuvres: [],
            message: 'Impossible de charger les résultats. Réessaie.',
          })),
          startWith<EtatRecherche>({
            oeuvres: [],
            message: '⏳ Recherche en cours…',
          }),
        );
      }),
      takeUntilDestroyed(),
    ).subscribe((resultat) => this.resultat.set(resultat));
  }

  rechercher(): void {
    this.recherches.next(this.motCle.trim());
  }
}
