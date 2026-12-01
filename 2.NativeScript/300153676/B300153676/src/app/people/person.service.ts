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
  ]);

  getPerson(id: number): Person {
    return this.items().find((person) => person.id === id);
  }
}
