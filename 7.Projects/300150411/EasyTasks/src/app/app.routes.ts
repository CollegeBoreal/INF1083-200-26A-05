import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () => import('./home/home.component')
      .then(m => m.HomeComponent)
  },

  {
    path: 'tasks',
    loadComponent: () => import('./Tasks/tasks.component')
      .then(m => m.TasksComponent)
  },

  {
    path: 'examples',
    loadComponent: () => import('./Examples/examples.component')
      .then(m => m.ExamplesComponent)
  },
];