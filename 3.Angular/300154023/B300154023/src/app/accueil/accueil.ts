import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  // Interpolation : données affichées avec {{ }}
  titre = 'Bienvenue INF1083';
  nom = 'Michel Stive';
  programme = 'Techniques des systèmes informatiques';

  // Directive conditionnelle (@if)
  connecte = signal(true);

  // Directive de répétition (@for)
  noms = ['Alice', 'Bob', 'Charlie'];
  competences = ['Angular', 'TypeScript', 'NativeScript', 'Git et GitHub'];

  // Évènement (click)
  message = signal('');
  compteur = signal(0);

  saluer(): void {
    this.compteur.update((n) => n + 1);
    this.message.set(`Bonjour ${this.nom}! Vous avez cliqué ${this.compteur()} fois.`);
  }

  basculerConnexion(): void {
    this.connecte.update((etat) => !etat);
  }
}
