import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Utilisateur {
  id: number;
  name: string;
}

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.css']
})
export class Accueil {
  private http = inject(HttpClient);
  titre = 'Bienvenue INF1083';
  message = signal('');
  utilisateurs = signal<Utilisateur[]>([]);

  saluer() {
    this.message.set('Bonjour !');
  }

  charger() {
    this.http.get<Utilisateur[]>(
      'https://jsonplaceholder.typicode.com/users'
    ).subscribe({
      next: data => this.utilisateurs.set(data),
      error: () => this.message.set('Erreur API')
    });
  }
}
