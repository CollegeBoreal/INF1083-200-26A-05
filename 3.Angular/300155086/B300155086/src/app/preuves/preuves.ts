import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preuves',
  imports: [CommonModule],
  templateUrl: './preuves.html',
  styleUrl: './preuves.css',
})
export class Preuves {

  preuves = [
    {
      nom: 'Téléphone',
      description: 'Le téléphone contient un message supprimé.'
    },
    {
      nom: 'Ordinateur',
      description: 'Historique de connexion suspect.'
    },
    {
      nom: 'Arme du crime',
      description: 'Présence d’ADN identifié.'
    },
    {
      nom: 'Caméra',
      description: 'Enregistrement interrompu à 21h04.'
    }
  ];

}