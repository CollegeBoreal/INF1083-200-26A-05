import { Routes } from '@angular/router';

import { Accueil } from './accueil/accueil';
import { Suspects } from './suspects/suspects';
import { Indices } from './indices/indices';
import { Interrogatoires } from './interrogatoires/interrogatoires';
import { Preuves } from './preuves/preuves';
import { Verdict } from './verdict/verdict';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'suspects', component: Suspects },
  { path: 'indices', component: Indices },
  { path: 'interrogatoires', component: Interrogatoires },
  { path: 'preuves', component: Preuves },
  { path: 'verdict', component: Verdict }
];
