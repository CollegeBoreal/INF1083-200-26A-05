import { Injectable, signal } from '@angular/core';
import { Person } from './person';

@Injectable({providedIn: 'root'})
export class PersonService {
  items = signal<Person[]>([
    { id: 1, name: 'Riyad Mahrez', nationality: 'Algérienne', position: 'Ailier droit' },
    { id: 2, name: 'Zinédine Zidane', nationality: 'Française', position: 'Milieu offensif' },
    { id: 3, name: 'Lionel Messi', nationality: 'Argentine', position: 'Attaquant' },
    { id: 4, name: 'Christine Sinclair', nationality: 'Canadienne', position: 'Attaquante' },
    { id: 5, name: 'Marta', nationality: 'Brésilienne', position: 'Attaquante' },
    { id: 6, name: 'Islam Slimani', nationality: 'Algérienne', position: 'Avant-centre' },
    { id: 7, name: 'Cristiano Ronaldo', nationality: 'Portugaise', position: 'Attaquant' },
    { id: 8, name: 'Kylian Mbappé', nationality: 'Française', position: 'Attaquant' },
    { id: 9, name: 'Sofiane Feghouli', nationality: 'Algérienne', position: 'Milieu de terrain' },
    { id: 10, name: 'Mohamed Salah', nationality: 'Égyptienne', position: 'Ailier droit' },
    { id: 11, name: 'Alexia Putellas', nationality: 'Espagnole', position: 'Milieu de terrain' },
    { id: 12, name: 'Achraf Hakimi', nationality: 'Marocaine', position: 'Arrière droit' },
    { id: 13, name: 'Luka Modrić', nationality: 'Croate', position: 'Milieu de terrain' },
    { id: 14, name: 'Wendie Renard', nationality: 'Française', position: 'Défenseure centrale' },
    { id: 15, name: 'Gianluigi Buffon', nationality: 'Italienne', position: 'Gardien de but' },
  ]);

  getPerson(id: number): Person {
    return this.items().find((person) => person.id === id);
  }
}
