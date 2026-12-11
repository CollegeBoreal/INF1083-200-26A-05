# 🚀 Introduction à Angular — INF1083

👤 **Younes Lounis** · 🆔 **300157416** · :octocat: [@lounisyounes](https://github.com/lounisyounes)
Collège Boréal · INF1083 — Développement d'applications · Automne 2026

---

## 🎯 Objectif

Créer une application **Angular**, comprendre les **composants**, le **data binding**, les **évènements**, les **directives**, le **routage**, et **consommer une API REST**.

Projet réalisé : **`B300157416`**

```text
3.Angular/300157416/
├── README.md
├── images/
│   ├── 01-accueil.png
│   ├── 02-utilisateurs.png
│   ├── 03-ng-version.png
│   ├── 04-ng-serve.png
│   ├── 05-clic-bouton.png
│   └── 06-recherche.png
└── B300157416/                       ← projet Angular
    └── src/app/
        ├── app.ts / app.html / app.css   ← barre de navigation + router-outlet
        ├── app.routes.ts                 ← routes / et /utilisateurs
        ├── app.config.ts                 ← provideRouter + provideHttpClient
        ├── utilisateur.ts                ← service HttpClient (API REST)
        ├── accueil/                      ← composant Accueil
        └── utilisateurs/                 ← composant ajouté : Utilisateurs
```

---

## ▶️ Exécuter le projet

```powershell
cd 3.Angular\300157416\B300157416
npm install
ng serve
```

Ouvrir : <http://localhost:4200>

---

## 📦 1. Installation

| Outil | Version |
|---|---|
| 🟢 Node.js | 26 |
| 🅰️ Angular CLI | 22.3.1 |

```powershell
npm install -g @angular/cli
ng version
```

<img src="images/03-ng-version.png" width="650" alt="Résultat de ng version">

---

## 🚀 2. Création du projet

```powershell
ng new B300157416 --routing --style=css
cd B300157416
ng serve
```

<img src="images/04-ng-serve.png" width="650" alt="Serveur ng serve démarré">

Ouvrir : <http://localhost:4200>

---

## 🧩 3. Composants

```powershell
ng generate component accueil
ng generate component utilisateurs
ng generate service utilisateur
```

| Composant | Route | Contenu |
|---|---|---|
| `Accueil` | `/` | Data binding, évènement, condition, liste |
| `Utilisateurs` ⭐ | `/utilisateurs` | Liste d'utilisateurs chargée depuis une API REST, avec recherche |

---

## 🔄 4. Data binding, évènements et directives (`Accueil`)

```typescript
titre = 'Bienvenue INF1083';
nom = 'Prof';
connecte = signal(true);
noms = ['Alice', 'Bob', 'Charlie'];

saluer() {
  this.clics.update((n) => n + 1);
  this.message.set(`Bonjour ${this.nom} ! (clic n° ${this.clics()})`);
}
```

```html
<h1>{{ titre }}</h1>

<button (click)="saluer()">Cliquez-moi</button>

@if (connecte()) {
  <p>✅ Connecté</p>
} @else {
  <p>⛔ Déconnecté</p>
}

<ul>
  @for (n of noms; track n) {
    <li>{{ n }}</li>
  }
</ul>
```

> 💡 Angular 17+ utilise la nouvelle syntaxe `@if` / `@for` à la place de `*ngIf` / `*ngFor`.

---

## 🌐 5. API REST (`Utilisateurs`)

`app.config.ts` :

```typescript
providers: [
  provideRouter(routes),
  provideHttpClient(withFetch()),
]
```

Service `utilisateur.ts` :

```typescript
private readonly http = inject(HttpClient);

lister(): Observable<Utilisateur[]> {
  return this.http.get<Utilisateur[]>('https://jsonplaceholder.typicode.com/users');
}
```

Le composant affiche les utilisateurs sous forme de cartes et permet de **filtrer par nom ou par ville**.

---

## 🛣️ 6. Routage

```typescript
export const routes: Routes = [
  { path: '', component: Accueil, title: 'Accueil' },
  { path: 'utilisateurs', component: Utilisateurs, title: 'Utilisateurs' },
  { path: '**', redirectTo: '' },
];
```

---

## 🧪 7. Tests

```powershell
ng test --watch=false
```

Résultat : **6 tests réussis** (4 fichiers), dont un test qui vérifie le filtre de recherche des utilisateurs.

---

## 🖼️ 8. Résultats

### Accueil

<img src="images/01-accueil.png" width="700" alt="Page Accueil">

### Après les clics

Après deux clics sur **Cliquez-moi**, le message *Bonjour Prof ! (clic n° 2)* s'affiche. Le bouton **Se déconnecter** fait passer l'état à *Déconnecté*.

<img src="images/05-clic-bouton.png" width="700" alt="Page Accueil après les clics">

### Utilisateurs (API REST)

Les 10 utilisateurs sont chargés depuis l'API :

<img src="images/02-utilisateurs.png" width="700" alt="Page Utilisateurs">

### Recherche

La recherche **south** filtre les utilisateurs par ville : il en reste 2.

<img src="images/06-recherche.png" width="700" alt="Recherche d'utilisateurs">

---

## 📚 Références

- [Angular](https://angular.dev)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com)
