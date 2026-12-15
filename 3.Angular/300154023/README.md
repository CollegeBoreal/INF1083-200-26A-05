# 🚀 Introduction à Angular — INF1083

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Programme :** Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  

---

## 🎯 Objectif

Découvrir les bases d'**Angular** en créant une première application Web. Dans ce laboratoire, j'ai réalisé :

- l'installation d'Angular CLI et la vérification de l'environnement ;
- la création du projet `B300154023` avec le routage et CSS ;
- la création de composants (`accueil` et `utilisateurs`) ;
- le **data binding** (interpolation `{{ }}`) ;
- la gestion d'un **évènement** `(click)` ;
- les **directives** de condition (`@if`) et de liste (`@for`) ;
- le **routage** entre deux pages ;
- la consommation d'une **API REST** avec `HttpClient` ;
- la personnalisation de l'interface avec **CSS** ;
- l'exécution avec `ng serve` et les tests unitaires avec `ng test`.

---

## 📁 Structure du travail

```text
3.Angular/300154023/
├── README.md
├── images/
│   ├── 01-accueil.png
│   ├── 02-evenement-bouton.png
│   ├── 03-api-utilisateurs.png
│   ├── 04-environnement.png
│   └── 05-ng-serve-tests.png
└── B300154023/
    ├── angular.json
    ├── package.json
    ├── public/
    └── src/
        ├── index.html
        ├── main.ts
        ├── styles.css
        └── app/
            ├── app.ts / app.html / app.css
            ├── app.config.ts
            ├── app.routes.ts
            ├── accueil/
            │   ├── accueil.ts
            │   ├── accueil.html
            │   ├── accueil.css
            │   └── accueil.spec.ts
            └── utilisateurs/
                ├── utilisateurs.ts
                ├── utilisateurs.html
                ├── utilisateurs.css
                └── utilisateurs.spec.ts
```

Les dossiers `node_modules/`, `dist/` et `.angular/` sont générés automatiquement et sont exclus par le fichier `.gitignore` du projet. Pour réinstaller les dépendances : `npm install`.

---

## 🛠️ 1. Installation et environnement

Installation d'Angular CLI :

```powershell
npm install -g @angular/cli
```

Vérification :

```powershell
node --version
npm --version
ng version
```

| Outil | Version |
|---|---|
| Node.js | v26.13.0 |
| npm | 11.20.0 |
| Angular CLI | 22.3.1 |
| @angular/core | 22.3.3 |
| TypeScript | 6.0.3 |
| Système | Windows 11 (win32 x64) |

<img src="images/04-environnement.png" alt="Versions de Node, npm et Angular CLI" width="800">

---

## 🏗️ 2. Création du projet

Dans mon répertoire `300154023` :

```powershell
ng new B300154023
```

Réponses aux questions :

```text
Would you like to use routing? Yes
Which stylesheet format? CSS
```

Puis :

```powershell
cd B300154023
ng serve
```

L'application est accessible à l'adresse **http://localhost:4200**.

---

## 🧩 3. Création des composants

```powershell
ng generate component accueil
ng g c utilisateurs
```

Chaque commande crée quatre fichiers : `.ts` (logique), `.html` (gabarit), `.css` (style) et `.spec.ts` (tests).

---

## ✍️ 4. Composant Accueil — data binding, évènement et directives

### accueil.ts

```typescript
import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {
  // Interpolation : données affichées avec {{ }}
  titre = 'Bienvenue INF1083';
  nom = 'Michel Stive';

  // Directive conditionnelle (@if)
  connecte = signal(true);

  // Directive de répétition (@for)
  noms = ['Alice', 'Bob', 'Charlie'];

  // Évènement (click)
  message = signal('');
  compteur = signal(0);

  saluer(): void {
    this.compteur.update((n) => n + 1);
    this.message.set(`Bonjour ${this.nom}! Vous avez cliqué ${this.compteur()} fois.`);
  }

  basculerConnexion(): void {
    this.connecte.update((etat) => !etat);
  }
}
```

### accueil.html (extrait)

```html
<h1>{{ titre }}</h1>

<button type="button" (click)="saluer()">Cliquez-moi</button>
@if (message()) {
  <p class="message">{{ message() }}</p>
}

@if (connecte()) {
  <p class="etat ok">Connecté</p>
} @else {
  <p class="etat ko">Déconnecté</p>
}

<ul>
  @for (nom of noms; track nom) {
    <li>{{ nom }}</li>
  }
</ul>
```

> **Remarque :** depuis Angular 17, la syntaxe recommandée pour les directives est `@if` et `@for` (le « control flow » intégré). Elle remplace `*ngIf` et `*ngFor`, qui exigent d'importer `NgIf` et `NgFor` dans le composant. J'ai donc utilisé la nouvelle syntaxe, qui donne le même résultat. De même, j'ai remplacé `alert()` par un message affiché dans la page, plus agréable pour l'utilisateur.

### Résultat

Page d'accueil au démarrage :

<img src="images/01-accueil.png" alt="Page d'accueil" width="800">

Après un clic sur **Cliquez-moi**, le message s'affiche et le compteur augmente :

<img src="images/02-evenement-bouton.png" alt="Message après le clic" width="800">

---

## 🌐 5. Consommer une API REST

### app.config.ts — activer HttpClient

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
  ],
};
```

### utilisateurs.ts

```typescript
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';

export interface Utilisateur {
  id: number;
  name: string;
  email: string;
  address: { city: string };
  company: { name: string };
}

@Component({
  selector: 'app-utilisateurs',
  styleUrl: './utilisateurs.css',
  templateUrl: './utilisateurs.html',
})
export class Utilisateurs implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://jsonplaceholder.typicode.com/users';

  utilisateurs = signal<Utilisateur[]>([]);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit(): void {
    this.http.get<Utilisateur[]>(this.url).subscribe({
      next: (data) => {
        console.log(data);
        this.utilisateurs.set(data);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set("Impossible de joindre l'API. Vérifiez la connexion Internet.");
        this.chargement.set(false);
      },
    });
  }
}
```

La page affiche les 10 utilisateurs reçus de l'API dans un tableau, avec un message de chargement et un message d'erreur si l'API ne répond pas.

<img src="images/03-api-utilisateurs.png" alt="Liste des utilisateurs reçue de l'API" width="800">

---

## 🛣️ 6. Routage

### app.routes.ts

```typescript
import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Utilisateurs } from './utilisateurs/utilisateurs';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'Accueil — B300154023' },
  { path: 'utilisateurs', component: Utilisateurs, title: 'Utilisateurs — B300154023' },
  { path: '**', redirectTo: '' },
];
```

### app.html — barre de navigation

```html
<header class="barre">
  <span class="logo">B300154023</span>
  <nav>
    <a routerLink="/" routerLinkActive="actif" [routerLinkActiveOptions]="{ exact: true }">Accueil</a>
    <a routerLink="/utilisateurs" routerLinkActive="actif">Utilisateurs</a>
  </nav>
</header>

<main>
  <router-outlet />
</main>
```

Le lien de la page active est souligné en jaune. Une adresse inconnue redirige vers l'accueil.

---

## 🎨 7. Style CSS

Chaque composant a son propre fichier CSS, dont le style ne s'applique qu'à ce composant. Exemple dans `accueil.css` :

```css
h1 {
  margin: 0 0 0.4rem;
  color: #0b3d2e;
}
```

Le fichier `src/styles.css` contient les styles globaux (police et couleur de fond).

---

## ✅ 8. Exécution et tests

```powershell
ng serve
ng test --watch=false
```

L'application se compile sans erreur et les **6 tests unitaires passent** (création des composants, affichage du titre, clic sur le bouton, liens de navigation et appel à l'API simulé avec `HttpTestingController`).

<img src="images/05-ng-serve-tests.png" alt="ng serve et ng test" width="800">

---

## 🧠 Commandes utilisées

| Commande | Utilité |
|---|---|
| `npm install -g @angular/cli` | Installer Angular CLI |
| `ng version` | Vérifier les versions |
| `ng new B300154023` | Créer le projet |
| `ng generate component accueil` | Créer un composant |
| `ng g c utilisateurs` | Créer un composant (forme courte) |
| `ng serve` | Démarrer le serveur de développement |
| `ng build` | Compiler l'application pour la production |
| `ng test --watch=false` | Lancer les tests unitaires une fois |

---

## 📝 Conclusion

Ce laboratoire m'a permis de comprendre le fonctionnement d'Angular : une application est composée de composants qui associent une logique TypeScript, un gabarit HTML et un style CSS. J'ai pratiqué le data binding, les évènements, les directives `@if` et `@for`, le routage entre plusieurs pages et la consommation d'une API REST avec `HttpClient`. Ces notions sont la base des applications Web d'entreprise, comme les tableaux de bord et les portails.

---

**INF1083 — Angular | 300154023**
