# 🚗 Mon Garage — Introduction à Angular

| | |
|---|---|
| **Étudiant** | Madjid Bouamara |
| **Matricule** | 300157424 |
| **Cours** | INF1083 — Développement d'applications |
| **Laboratoire** | 3.Angular |
| **Projet** | [`B300157424`](B300157424) |

---

## 🎯 Objectif

Créer ma première application Angular. J'ai choisi le thème d'un **garage automobile** : l'application présente le garage, affiche des modèles de voitures chargés depuis une API REST, et donne les coordonnées du garage.

Ce laboratoire m'a permis de pratiquer :

- l'installation de Node.js et d'Angular CLI ;
- la création d'un projet avec `ng new` ;
- les composants ;
- le data binding et les évènements ;
- les blocs `@if` et `@for` ;
- la consommation d'une API REST avec `HttpClient` ;
- le routage entre plusieurs pages ;
- le style CSS.

---

## 🛠️ 1. Environnement

| Outil | Version |
|---|---|
| Node.js | 26.14.0 |
| npm | 11.21.3 |
| Angular CLI | 22.3.0 |
| Système | Windows 11 (win32 x64) |

Installation :

```powershell
winget install OpenJS.NodeJS.LTS
npm install -g @angular/cli
ng version
```

> 💡 **Problème rencontré :** après l'installation de Node.js, PowerShell ne trouvait pas `npm`. Le PATH n'était pas rechargé. Je l'ai réglé en rouvrant le terminal (ou avec la commande ci-dessous).
>
> ```powershell
> $env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
> ```

---

## 🚀 2. Création du projet

```powershell
cd INF1083-200-26A-05\3.Angular\300157424
ng new B300157424 --routing --style=css --ssr=false --skip-git
cd B300157424
ng serve
```

- `--routing` : active le routage ;
- `--style=css` : utilise le CSS classique ;
- `--ssr=false` : pas de rendu côté serveur (inutile pour ce lab) ;
- `--skip-git` : ne crée pas un second dépôt Git dans le dépôt du cours.

L'application tourne sur **http://localhost:4200**.

---

## 📁 3. Structure de mon application

```text
B300157424/src/app/
├── app.ts / app.html / app.css    → composant principal (en-tête, menu, pied de page)
├── app.routes.ts                  → les routes
├── app.config.ts                  → configuration (routeur + HttpClient)
├── voiture.ts                     → service qui appelle l'API
├── accueil/                       → page d'accueil
├── vehicules/                     → page des véhicules (API REST)
└── contact/                       → page de contact
```

Les composants ont été créés avec la commande :

```powershell
ng generate component accueil
ng generate component vehicules
ng generate component contact
ng generate service voiture
```

---

## 🏠 4. Page Accueil — data binding, évènements, conditions et listes

![Page Accueil](images/accueil.png)

### Data binding (interpolation)

Les variables du fichier `accueil.ts` s'affichent dans `accueil.html` avec `{{ }}` :

```typescript
titre = 'Bienvenue dans Mon Garage';
proprietaire = 'Madjid';
```

```html
<h2>{{ titre }}</h2>
<p>Propriétaire : <strong>{{ proprietaire }}</strong></p>
```

### Évènements `(click)`

Deux boutons appellent des méthodes du composant :

```html
<button (click)="saluer()">Dire bonjour</button>
<button (click)="basculerOuverture()">Ouvrir / Fermer le garage</button>
```

```typescript
basculerOuverture() {
  this.ouvert = !this.ouvert;
}
```

### Condition `@if`

Le message change selon la valeur de `ouvert` :

```html
@if (ouvert) {
  <p class="ouvert">🟢 Le garage est ouvert</p>
} @else {
  <p class="ferme">🔴 Le garage est fermé</p>
}
```

### Liste `@for`

```html
@for (service of services; track service) {
  <li>🔧 {{ service }}</li>
}
```

> ℹ️ `@if` et `@for` sont la syntaxe moderne d'Angular (depuis la version 17). Elle remplace `*ngIf` et `*ngFor` montrés dans les notes de cours.

---

## 🚘 5. Page Véhicules — consommer une API REST

![Page Véhicules](images/vehicules.png)

J'utilise l'API publique de la **NHTSA** (agence américaine de sécurité routière), qui donne les modèles de voitures d'une marque :

```text
https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/toyota?format=json
```

### Activer HttpClient — `app.config.ts`

```typescript
providers: [
  provideBrowserGlobalErrorListeners(),
  provideRouter(routes),
  provideHttpClient()
]
```

### Le service — `voiture.ts`

```typescript
@Injectable({ providedIn: 'root' })
export class Voiture {
  private http = inject(HttpClient);
  private api = 'https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/';

  getModeles(marque: string): Observable<Modele[]> {
    return this.http
      .get<{ Results: Modele[] }>(this.api + marque + '?format=json')
      .pipe(map(reponse => reponse.Results));
  }
}
```

### Le composant — `vehicules.ts`

Quand on clique sur une marque, le composant appelle le service et garde les 15 premiers modèles :

```typescript
charger(marque: string) {
  this.marqueChoisie.set(marque);
  this.chargement.set(true);
  this.voitureService.getModeles(marque).subscribe(resultats => {
    this.modeles.set(resultats.slice(0, 15));
    this.chargement.set(false);
  });
}
```

---

## 📞 6. Page Contact

![Page Contact](images/contact.png)

Une page simple qui affiche les coordonnées du garage par interpolation.

---

## 🛣️ 7. Routage

`app.routes.ts` :

```typescript
export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'vehicules', component: Vehicules },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
```

Le menu dans `app.html` utilise `routerLink`, et `routerLinkActive` souligne en jaune la page active :

```html
<a routerLink="/" routerLinkActive="actif" [routerLinkActiveOptions]="{ exact: true }">Accueil</a>
<a routerLink="/vehicules" routerLinkActive="actif">Véhicules</a>
<a routerLink="/contact" routerLinkActive="actif">Contact</a>
```

---

## ▶️ 8. Exécuter le projet

```powershell
cd 3.Angular\300157424\B300157424
npm install
ng serve
```

Puis ouvrir **http://localhost:4200**.

---

## ✅ Conclusion

Ce laboratoire m'a montré qu'une application Angular est faite de **composants** reliés par le **routage**. Le data binding relie le code TypeScript à l'HTML, et un **service** avec `HttpClient` permet de récupérer des données d'une API. La difficulté principale a été la configuration de l'environnement Windows (PATH de Node.js).
