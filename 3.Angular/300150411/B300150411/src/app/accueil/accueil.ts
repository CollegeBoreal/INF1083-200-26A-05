import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  readonly matricule = '300150411';
  readonly programme = 'Techniques des systèmes informatiques';
  readonly sujets = [
    'Les composants Angular',
    'Le data binding',
    'Les événements et les directives',
    'Le routage entre les pages',
    'Les appels à une API REST',
  ];
  nom = 'Bourhane Kessouri';
  message = '';

  saluer(): void {
    this.message = `Bonjour ${this.nom.trim() || 'étudiant'} ! Bienvenue dans mon projet Angular.`;
  }
}
