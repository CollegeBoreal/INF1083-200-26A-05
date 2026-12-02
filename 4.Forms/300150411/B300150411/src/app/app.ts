
import { Component } from '@angular/core';
import { Accueil } from './accueil/accueil';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Accueil],
  template: '<app-accueil></app-accueil>',
})
export class App {}
