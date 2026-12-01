import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Services } from './services/services';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'services', component: Services },
  { path: '**', redirectTo: '' }
];