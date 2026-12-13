import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Utilisateurs } from './utilisateurs/utilisateurs';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'Accueil — B300154023' },
  { path: 'utilisateurs', component: Utilisateurs, title: 'Utilisateurs — B300154023' },
  { path: '**', redirectTo: '' },
];
