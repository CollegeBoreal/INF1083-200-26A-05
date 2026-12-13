import { Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil {
  titre = 'Bienvenue INF1083';
  nom = 'Prof';
  connecte = true;
  noms = ['Alice', 'Bob', 'Charlie'];
  compteur = 0;
  message = '';

  saluer() {
    this.compteur++;
    this.message = 'Bonjour ' + this.nom + ' !';
  }

  basculer() {
    this.connecte = !this.connecte;
  }

  ajouter(valeur: string) {
    const v = valeur.trim();
    if (v) {
      this.noms = [...this.noms, v];
    }
  }

  supprimer(n: string) {
    this.noms = this.noms.filter(x => x !== n);
  }
}