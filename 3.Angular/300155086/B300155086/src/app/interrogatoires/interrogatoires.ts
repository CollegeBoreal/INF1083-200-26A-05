import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-interrogatoires',
  imports: [CommonModule],
  templateUrl: './interrogatoires.html',
  styleUrl: './interrogatoires.css',
})
export class Interrogatoires {

  interrogatoires = [
    {
      suspect: 'Sarah Dubois',
      reponse: 'J’étais à la maison la soirée du meurtre.'
    },
    {
      suspect: 'Marc Tremblay',
      reponse: 'Je travaillais seul dans mon bureau.'
    },
    {
      suspect: 'Julie Gagnon',
      reponse: 'Je soupais au restaurant avec des amis.'
    }
  ];

}