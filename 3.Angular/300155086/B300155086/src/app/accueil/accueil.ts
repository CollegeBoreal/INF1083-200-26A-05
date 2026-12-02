import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  titre = 'DOSSIER NOIR';
  affaire = 'Affaire Alexandre Martin';
  description =
    "Un entrepreneur a été retrouvé sans vie dans son bureau. Trois suspects sont impliqués. Examinez les indices et trouvez le coupable.";
}
