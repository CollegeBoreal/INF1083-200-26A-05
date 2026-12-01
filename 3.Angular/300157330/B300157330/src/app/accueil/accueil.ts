import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

interface Profil {
  id: number;
  name: string;
}

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  private readonly http = inject(HttpClient);
  private readonly profils = signal<Profil[]>([]);

  readonly titre = 'Annuaire Boréal';
  readonly chargement = signal(false);
  readonly erreur = signal('');
  profilsVisibles = false;

  get noms(): string[] {
    return this.profils().map((profil) => profil.name);
  }

  basculerProfils(): void {
    this.profilsVisibles = !this.profilsVisibles;

    if (this.profilsVisibles && this.profils().length === 0 && !this.chargement()) {
      this.chargerProfils();
    }
  }

  private chargerProfils(): void {
    this.chargement.set(true);
    this.erreur.set('');

    this.http.get<Profil[]>('https://jsonplaceholder.typicode.com/users').subscribe({
      next: (profils) => {
        this.profils.set(profils);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set('Impossible de charger les profils. Réessaie dans un instant.');
        this.chargement.set(false);
      },
    });
  }
}