import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  // Data binding : affichage
  titre = 'Bienvenue INF1083';
  nom = 'Prof';

  // Directive conditionnelle
  connecte = signal(true);

  // Directive de liste
  noms = ['Alice', 'Bob', 'Charlie'];

  // Évènement
  clics = signal(0);
  message = signal('');

  saluer() {
    this.clics.update((n) => n + 1);
    this.message.set(`Bonjour ${this.nom} ! (clic n° ${this.clics()})`);
  }

  basculerConnexion() {
    this.connecte.update((v) => !v);
  }
}
