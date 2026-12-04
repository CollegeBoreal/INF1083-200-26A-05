import { Component, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';

import { MuseeService, Oeuvre } from '../shared/musee.service';

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  private readonly musee = inject(MuseeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly oeuvres = signal<Oeuvre[]>([]);
  readonly message = signal('⏳ Chargement des œuvres…');

  ngOnInit(): void {
    this.musee.rechercher('landscape')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (oeuvres) => {
          this.oeuvres.set(oeuvres);
          this.message.set(oeuvres.length ? '' : 'Aucune œuvre à afficher.');
        },
        error: () => {
          this.message.set('Impossible de charger les œuvres. Vérifie ta connexion.');
        },
      });
  }
}