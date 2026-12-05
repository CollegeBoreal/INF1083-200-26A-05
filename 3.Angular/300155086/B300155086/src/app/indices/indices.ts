import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-indices',
  imports: [CommonModule],
  templateUrl: './indices.html',
  styleUrl: './indices.css',
})
export class Indices {

  indices = [
    'Empreinte digitale sur la porte',
    'Message supprimé sur le téléphone',
    'Caméra de surveillance inactive',
    'Rapport ADN retrouvé sur l’arme'
  ];

}