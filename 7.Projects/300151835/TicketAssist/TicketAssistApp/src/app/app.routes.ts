import { Routes } from '@angular/router';
import { Accueil, ListeTickets, NouveauTicket } from './tickets';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'accueil' },
  { path: 'accueil', component: Accueil },
  { path: 'nouveau', component: NouveauTicket },
  { path: 'tickets', component: ListeTickets },
  { path: '**', redirectTo: 'accueil' },
];
