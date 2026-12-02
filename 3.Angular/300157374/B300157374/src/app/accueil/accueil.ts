import { Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  readonly titre = 'Bienvenue INF1083';

  saluer(): void {
    window.alert('Bonjour !');
  }
}
