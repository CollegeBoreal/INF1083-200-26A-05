import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  titre = 'Bienvenue dans Mon Garage';
  proprietaire = 'Madjid';
  ouvert = true;

  services = ['Changement d\'huile', 'Pneus', 'Freins', 'Diagnostic'];

  basculerOuverture() {
    this.ouvert = !this.ouvert;
  }

  saluer() {
    alert('Bonjour ' + this.proprietaire + ' ! Votre garage est prêt.');
  }
}
