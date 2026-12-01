
import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil implements OnInit {
  private http = inject(HttpClient);

  titre = 'Bienvenue INF1083';
  nom = 'Prof';

  connecte = true;
  noms = ['Alice', 'Bob', 'Charlie'];

  utilisateurs: any[] = [];

  saluer() {
    alert('Bonjour !');
  }

  ngOnInit() {
    console.log('LE COMPOSANT ACCUEIL EST CHARGÉ');

    this.http
      .get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: (data) => {
          this.utilisateurs = data;
          console.log('Utilisateurs chargés :', data);
        },
        error: (erreur) => {
          console.error('Erreur de chargement API :', erreur);
        }
      });
  }
}
