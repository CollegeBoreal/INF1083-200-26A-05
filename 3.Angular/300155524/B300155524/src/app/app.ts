import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Accueil } from './accueil/accueil';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Accueil],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'B300155524';
}
