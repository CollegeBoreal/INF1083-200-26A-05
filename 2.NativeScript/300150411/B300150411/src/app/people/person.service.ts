import { Injectable, signal } from '@angular/core';
import { Person } from './person';

@Injectable({ providedIn: 'root' })
export class PersonService {
  readonly items = signal<Person[]>([
    {
      id: 1,
      name: 'Luffy',
      affiliation: 'Straw Hat Pirates — Captain',
      notableAchievements: ['Leads the Straw Hat Pirates', 'Dreams of becoming King of the Pirates'],
    },
    {
      id: 2,
      name: 'Zoro',
      affiliation: 'Straw Hat Pirates — Swordsman',
      notableAchievements: ['A skilled three-sword-style fighter', 'Aims to become the world’s greatest swordsman'],
    },
    {
      id: 3,
      name: 'Nami',
      affiliation: 'Straw Hat Pirates — Navigator',
      notableAchievements: ['Guides the crew across the seas', 'Dreams of drawing a map of the entire world'],
    },
    {
      id: 4,
      name: 'Usopp',
      affiliation: 'Straw Hat Pirates — Sniper',
      notableAchievements: ['The crew’s skilled marksman', 'Aims to become a brave warrior of the sea'],
    },
    {
      id: 5,
      name: 'Sanji',
      affiliation: 'Straw Hat Pirates — Cook',
      notableAchievements: ['Prepares meals for the crew', 'Dreams of finding the All Blue'],
    },
    {
      id: 6,
      name: 'Chopper',
      affiliation: 'Straw Hat Pirates — Doctor',
      notableAchievements: ['Cares for the crew as its doctor', 'Dreams of becoming a doctor who can cure every illness'],
    },
    {
      id: 7,
      name: 'Robin',
      affiliation: 'Straw Hat Pirates — Archaeologist',
      notableAchievements: ['Studies the Poneglyphs', 'Seeks to uncover the true history of the world'],
    },
    {
      id: 8,
      name: 'Franky',
      affiliation: 'Straw Hat Pirates — Shipwright',
      notableAchievements: ['Built the Thousand Sunny', 'Dreams of seeing his ship sail to the end of the Grand Line'],
    },
    {
      id: 9,
      name: 'Brook',
      affiliation: 'Straw Hat Pirates — Musician',
      notableAchievements: ['Entertains the crew with music', 'Promised to reunite with Laboon'],
    },
    {
      id: 10,
      name: 'Jinbe',
      affiliation: 'Straw Hat Pirates — Helmsman',
      notableAchievements: ['A master of Fish-Man Karate', 'Helmsman of the Thousand Sunny'],
    },
  ]);

  getPerson(id: number): Person {
    return this.items().find((person) => person.id === id);
  }
}