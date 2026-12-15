import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';

export interface Utilisateur {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string };
  company: { name: string };
}

@Component({
  imports: [],
  selector: 'app-utilisateurs',
  styleUrl: './utilisateurs.css',
  templateUrl: './utilisateurs.html',
})
export class Utilisateurs implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://jsonplaceholder.typicode.com/users';

  utilisateurs = signal<Utilisateur[]>([]);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit(): void {
    this.http.get<Utilisateur[]>(this.url).subscribe({
      next: (data) => {
        console.log(data);
        this.utilisateurs.set(data);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de joindre l'API. Vérifiez la connexion Internet.");
        this.chargement.set(false);
      },
    });
  }
}
