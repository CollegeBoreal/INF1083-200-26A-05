import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ProjectItem } from './project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly initialItems: ProjectItem[] = [
    {
      id: 1,
      title: 'Station de tri automatisée',
      category: 'Maintenance',
      status: 'En cours',
      summary: 'Vérification des capteurs, relais de sécurité et calibration du convoyeur.',
    },
    {
      id: 2,
      title: 'Tableau de bord RxJS',
      category: 'Mobile',
      status: 'Terminé',
      summary: 'Recherche réactive avec debounceTime et switchMap sur NativeScript Angular.',
    },
    {
      id: 3,
      title: 'Animations CSS & Gestures',
      category: 'Mobile',
      status: 'Terminé',
      summary: 'Animation déclarative @keyframes et séquence impérative view.animate().',
    },
  ];

  private readonly itemsSubject = new BehaviorSubject<ProjectItem[]>(this.initialItems);
  readonly items$: Observable<ProjectItem[]> = this.itemsSubject.asObservable();

  getById(id: number): ProjectItem | undefined {
    return this.itemsSubject.value.find((item) => item.id === id);
  }

  addProject(title: string, category: string, summary: string): void {
    const current = this.itemsSubject.value;
    const nextId = current.length > 0 ? Math.max(...current.map((i) => i.id)) + 1 : 1;
    const created: ProjectItem = {
      id: nextId,
      title: title.trim(),
      category: category.trim() || 'Général',
      status: 'Nouveau',
      summary: summary.trim() || 'Projet ajouté depuis l’application mobile.',
    };
    this.itemsSubject.next([created, ...current]);
  }
}
