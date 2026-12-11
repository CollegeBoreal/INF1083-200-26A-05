import { Injectable, signal } from '@angular/core';
import { Person } from './person';

@Injectable({providedIn: 'root'})
export class PersonService {
  items = signal<Person[]>([
    { id: 1, name: 'Brendan Eich', nationality: 'Américaine', notableAchievements: ['Créateur du langage JavaScript', 'Cofondateur de Mozilla'] },
    { id: 2, name: 'Anders Hejlsberg', nationality: 'Danoise', notableAchievements: ['Créateur de TypeScript', 'Architecte principal de C#', 'Créateur de Turbo Pascal'] },
    { id: 3, name: 'Miško Hevery', nationality: 'Américaine', notableAchievements: ['Créateur d\'AngularJS', 'Créateur de Qwik'] },
    { id: 4, name: 'Jordan Walke', nationality: 'Américaine', notableAchievements: ['Créateur de React chez Facebook'] },
    { id: 5, name: 'Evan You', nationality: 'Chinoise', notableAchievements: ['Créateur de Vue.js', 'Créateur de Vite'] },
    { id: 6, name: 'Rich Harris', nationality: 'Britannique', notableAchievements: ['Créateur de Svelte', 'Créateur de Rollup'] },
    { id: 7, name: 'Ryan Dahl', nationality: 'Américaine', notableAchievements: ['Créateur de Node.js', 'Créateur de Deno'] },
    { id: 8, name: 'James Gosling', nationality: 'Canadienne', notableAchievements: ['Créateur du langage Java'] },
    { id: 9, name: 'Chris Lattner', nationality: 'Américaine', notableAchievements: ['Créateur du langage Swift', 'Cocréateur de LLVM'] },
    { id: 10, name: 'Guido van Rossum', nationality: 'Néerlandaise', notableAchievements: ['Créateur du langage Python'] },
    { id: 11, name: 'Rasmus Lerdorf', nationality: 'Dano-canadienne', notableAchievements: ['Créateur du langage PHP'] },
    { id: 12, name: 'Yukihiro Matsumoto', nationality: 'Japonaise', notableAchievements: ['Créateur du langage Ruby'] },
  ]);

  getPerson(id: number): Person {
    return this.items().find((person) => person.id === id);
  }
}
