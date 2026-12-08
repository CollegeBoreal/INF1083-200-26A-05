import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { timeout } from 'rxjs';

interface Utilisateur {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-exemples',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './exemples.html',
  styleUrl: './exemples.css',
})
export class Exemples implements OnInit {
  private readonly http = inject(HttpClient);

  readonly utilisateurs = signal<Utilisateur[]>([]);
  readonly chargement = signal(true);
  readonly erreur = signal('');

  ngOnInit(): void {
    this.chargerUtilisateurs();
  }

  chargerUtilisateurs(): void {
    this.chargement.set(true);
    this.erreur.set('');
    this.http
      .get<Utilisateur[]>('https://jsonplaceholder.typicode.com/users?_limit=5')
      .pipe(timeout({ first: 8000 }))
      .subscribe({
        next: (utilisateurs) => {
          this.utilisateurs.set(utilisateurs);
          this.chargement.set(false);
        },
        error: () => {
          this.erreur.set(
            'Le service de démonstration ne répond pas. Vérifie la connexion Internet et réessaie.',
          );
          this.chargement.set(false);
        },
      });
  }
}
