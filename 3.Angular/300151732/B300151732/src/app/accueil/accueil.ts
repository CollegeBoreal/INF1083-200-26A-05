import { Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  titre = 'Bonjour B300151732';

  noms = [
    'Alice',
    'Bob',
    'Charlie'
  ];

  saluer() {
    alert('Bonjour INF1083 !');
  }
}