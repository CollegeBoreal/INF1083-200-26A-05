import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  titre = 'Bienvenue INF1083';
  nom = 'Prof';

  connecte = true;

  noms = ['Alice', 'Bob', 'Charlie'];

  saluer() {
    alert('Bonjour !');
  }
}