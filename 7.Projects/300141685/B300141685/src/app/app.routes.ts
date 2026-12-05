import { Routes } from '@angular/router'

import { AccueilComponent } from './pages/accueil/accueil.component'
import { PaysListeComponent } from './pages/pays/pays-liste.component'
import { DetailComponent } from './pages/detail/detail.component'
import { FavorisComponent } from './pages/favoris/favoris.component'
import { AProposComponent } from './pages/apropos/apropos.component'

export const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'pays', component: PaysListeComponent },
  { path: 'pays/:code', component: DetailComponent },
  { path: 'favoris', component: FavorisComponent },
  { path: 'apropos', component: AProposComponent },
]
