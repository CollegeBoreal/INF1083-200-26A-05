import { Component, inject, signal } from '@angular/core';
import { Voiture, Modele } from '../voiture';

@Component({
  imports: [],
  selector: 'app-vehicules',
  styleUrl: './vehicules.css',
  templateUrl: './vehicules.html',
})
export class Vehicules {
  private voitureService = inject(Voiture);

  marques = ['toyota', 'honda', 'ford', 'tesla'];
  marqueChoisie = signal('');
  modeles = signal<Modele[]>([]);
  chargement = signal(false);

  charger(marque: string) {
    this.marqueChoisie.set(marque);
    this.chargement.set(true);
    this.voitureService.getModeles(marque).subscribe(resultats => {
      this.modeles.set(resultats.slice(0, 15));
      this.chargement.set(false);
    });
  }
}
