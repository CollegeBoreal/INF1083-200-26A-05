import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Vehicules } from './vehicules/vehicules';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'vehicules', component: Vehicules },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
