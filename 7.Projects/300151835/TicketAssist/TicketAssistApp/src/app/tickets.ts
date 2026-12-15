import { Component, Injectable, NO_ERRORS_SCHEMA, computed, inject, signal } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule } from '@nativescript/angular';

type Ticket = { id: number; titre: string; description: string; ferme: boolean };
const api = 'http://10.0.2.2:3210';

@Injectable({ providedIn: 'root' })
class TicketsStore {
  private readonly donnees = signal<Ticket[]>([]);
  readonly tickets = this.donnees.asReadonly();
  readonly ouverts = computed(() => this.tickets().filter(ticket => !ticket.ferme).length);
  readonly erreur = signal('');

  constructor() {
    void this.actualiser();
  }

  async actualiser(): Promise<void> {
    try {
      const resultat = await fetch(api + '/tickets');
      if (!resultat.ok) throw new Error('Lecture impossible');
      this.donnees.set(await resultat.json() as Ticket[]);
      this.erreur.set('');
    } catch {
      this.erreur.set('API indisponible. Vérifie que le serveur est démarré.');
    }
  }

  async ajouter(titre: string, description: string): Promise<void> {
    const resultat = await fetch(api + '/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titre, description })
    });
    if (!resultat.ok) throw new Error('Création impossible');
    await this.actualiser();
  }

  async fermer(id: number): Promise<void> {
    const resultat = await fetch(api + '/tickets/' + id + '/fermer', { method: 'PATCH' });
    if (!resultat.ok) throw new Error('Fermeture impossible');
    await this.actualiser();
  }
}

@Component({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Ticket Assist · Accueil" />
    <StackLayout class="p-4">
      <Label [text]="'Tickets ouverts : ' + store.ouverts()"></Label>
      <Label [text]="store.erreur()" textWrap="true"></Label>
      <Button text="Créer un ticket" [nsRouterLink]="['/nouveau']"></Button>
      <Button text="Voir les tickets" [nsRouterLink]="['/tickets']"></Button>
    </StackLayout>`,
})
export class Accueil {
  readonly store = inject(TicketsStore);
}

@Component({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, NativeScriptRouterModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Nouveau ticket" />
    <StackLayout class="p-4">
      <Label text="Titre"></Label>
      <TextField [(ngModel)]="titre" hint="Ex. Imprimante hors ligne" maxLength="80" />
      <Label text="Description"></Label>
      <TextView [(ngModel)]="description" hint="Décris le problème" maxLength="500" height="120" />
      <Button text="Enregistrer" (tap)="enregistrer()"></Button>
      <Label [text]="message()" textWrap="true"></Label>
      <Button text="Voir les tickets" [nsRouterLink]="['/tickets']"></Button>
    </StackLayout>`,
})
export class NouveauTicket {
  private readonly store = inject(TicketsStore);
  titre = '';
  description = '';
  readonly message = signal('');

  async enregistrer(): Promise<void> {
    const titre = this.titre.trim();
    const description = this.description.trim();
    if (!titre || !description) {
      this.message.set('Remplis les deux champs.');
      return;
    }
    try {
      await this.store.ajouter(titre, description);
      this.titre = '';
      this.description = '';
      this.message.set('Ticket enregistré.');
    } catch {
      this.message.set('Impossible d’enregistrer le ticket.');
    }
  }
}

@Component({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Liste des tickets" />
    <GridLayout rows="auto, auto, *" class="p-4">
      <Button row="0" text="Nouveau ticket" [nsRouterLink]="['/nouveau']"></Button>
      <Label row="1" [text]="message() || store.erreur() || (store.tickets().length ? '' : 'Aucun ticket.')"></Label>
      <ListView row="2" [items]="store.tickets()">
        <ng-template let-ticket="item">
          <StackLayout class="p-2">
            <Label [text]="'#' + ticket.id + ' · ' + ticket.titre" textWrap="true"></Label>
            <Label [text]="ticket.description" textWrap="true"></Label>
            <Label [text]="ticket.ferme ? 'Fermé' : 'Ouvert'"></Label>
            <Button text="Fermer le ticket" [isEnabled]="!ticket.ferme" (tap)="fermer(ticket.id)"></Button>
          </StackLayout>
        </ng-template>
      </ListView>
    </GridLayout>`,
})
export class ListeTickets {
  readonly store = inject(TicketsStore);
  readonly message = signal('');

  async fermer(id: number): Promise<void> {
    try {
      await this.store.fermer(id);
      this.message.set('Ticket fermé.');
    } catch {
      this.message.set('Impossible de fermer le ticket.');
    }
  }
}
