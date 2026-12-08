import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Exemples } from './exemples/exemples';

export const routes: Routes = [
  { path: '', component: Accueil, pathMatch: 'full' },
  { path: 'exemples', component: Exemples },
  { path: '**', redirectTo: '' },
];
