import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-suspects',
  imports: [CommonModule],
  templateUrl: './suspects.html',
  styleUrl: './suspects.css',
})
export class Suspects {

  suspects = [
    {
      nom: 'Sarah Dubois',
      profession: 'Secrétaire',
      alibi: 'À la maison'
    },
    {
      nom: 'Marc Tremblay',
      profession: 'Associé',
      alibi: 'Au bureau'
    },
    {
      nom: 'Julie Gagnon',
      profession: 'Ex-conjointe',
      alibi: 'Au restaurant'
    }
  ];

}