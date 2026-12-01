import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil {
  titre = 'Bienvenue sur mon site';
  message = 'Un projet web moderne développé avec Angular.';
  nomEtudiante = '300155909';
  decouvrir() {
    document.getElementById('statistiques')?.scrollIntoView({ behavior: 'smooth' });
  }
}