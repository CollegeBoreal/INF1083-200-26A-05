import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { Utilisateur, UtilisateurService } from '../utilisateur';

@Component({
  imports: [],
  selector: 'app-utilisateurs',
  styleUrl: './utilisateurs.css',
  templateUrl: './utilisateurs.html',
})
export class Utilisateurs {
  private readonly service = inject(UtilisateurService);

  erreur = signal(false);

  // API REST : https://jsonplaceholder.typicode.com/users
  utilisateurs = toSignal(
    this.service.lister().pipe(
      catchError(() => {
        this.erreur.set(true);
        return of([] as Utilisateur[]);
      }),
    ),
  );

  recherche = signal('');

  filtres = computed(() => {
    const texte = this.recherche().toLowerCase();
    return (this.utilisateurs() ?? []).filter(
      (u) => u.name.toLowerCase().includes(texte) || u.address.city.toLowerCase().includes(texte),
    );
  });

  chercher(event: Event) {
    this.recherche.set((event.target as HTMLInputElement).value);
  }
}
