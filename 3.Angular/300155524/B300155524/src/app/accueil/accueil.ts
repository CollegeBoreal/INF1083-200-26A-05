import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  titre = 'Bienvenue dans mon application Angular';
  etudiant = 'Mohand Cherif Berihan';
  matricule = '300155524';
  cours = 'INF1083-200-26A-05';

  compteur = signal(0);
  afficherDetails = signal(true);

  sujets = [
    'Angular CLI et Composants',
    'Data Binding ({{ }})',
    'Événements ((click))',
    'Directives et contrôle (@if / @for)',
    'Styles CSS',
  ];

  incrementer() {
    this.compteur.update((n) => n + 1);
  }

  basculerDetails() {
    this.afficherDetails.update((v) => !v);
  }
}
