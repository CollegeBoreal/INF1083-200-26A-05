# 🚀 Introduction à Angular — INF1083

**Étudiant :** Ahmed Islam Belkacemi
**Matricule :** 300147065
**Programme :** Techniques des systèmes informatiques
**Cours :** INF1083 — Développement d'applications

---

## 🎯 Objectif

L'objectif de ce laboratoire est de découvrir les bases d'**Angular** et de créer une première application Web.

Dans ce laboratoire, j'ai réalisé :

- la vérification de Node.js, npm et Angular CLI
- la création d'une application Angular
- la création d'un composant `Accueil`
- l'utilisation du Data Binding
- la gestion d'un événement avec un bouton
- la configuration du routage Angular
- la personnalisation de l'interface avec CSS
- l'exécution et le test de l'application avec `ng serve`

Le projet réalisé est :

```text
B300147065
```

---

## 🛠️ 1. Environnement Angular

J'ai vérifié mon environnement de développement avec :

```powershell
node --version
npm --version
ng version
```

Versions utilisées :

- **Node.js :** v24.21.0
- **npm :** 11.19.0
- **Angular CLI :** 22.3.0
- **Système :** Windows 64 bits

---

## 🏗️ 2. Création du projet

Dans mon répertoire étudiant `300147065`, j'ai créé l'application avec :

```powershell
ng new B300147065
```

Lors de la création du projet, j'ai utilisé :

- **Routing :** Yes
- **Stylesheet :** CSS
- **SSR / SSG :** No

Le projet a été créé dans :

```text
3.Angular/300147065/B300147065
```

Pour entrer dans le projet :

```powershell
cd B300147065
```

---

## 📁 3. Structure du projet

Le projet Angular contient notamment :

```text
src/
└── app/
    ├── app.config.ts
    ├── app.css
    ├── app.html
    ├── app.routes.ts
    ├── app.spec.ts
    ├── app.ts
    └── accueil/
        ├── accueil.css
        ├── accueil.html
        ├── accueil.spec.ts
        └── accueil.ts
```

Cette organisation permet de séparer la logique TypeScript, l'interface HTML, les styles CSS et le routage.

---

## 🧩 4. Composant Accueil

J'ai créé le composant `Accueil` avec :

```powershell
ng g c accueil
```

Dans `accueil.ts`, le composant contient notamment :

```typescript
export class Accueil {
  titre = 'Bienvenue INF1083';

  saluer() {
    alert('Bonjour !');
  }
}
```

La variable `titre` peut être utilisée dans l'interface grâce au Data Binding.

---

## 🔄 5. Data Binding

Le Data Binding permet de connecter les données TypeScript à l'interface HTML.

Exemple :

```html
{{ titre }}
```

avec :

```typescript
titre = 'Bienvenue INF1083';
```

---

## 🖱️ 6. Gestion d'un événement

J'ai utilisé un événement Angular avec le bouton :

```html
<button (click)="saluer()">
  👋 Cliquez-moi
</button>
```

La fonction appelée est :

```typescript
saluer() {
  alert('Bonjour !');
}
```

Lorsque l'utilisateur clique sur le bouton, une fenêtre contenant **Bonjour !** apparaît.

---

## 🛣️ 7. Routage Angular

Dans `app.routes.ts`, j'ai configuré la route principale :

```typescript
import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';

export const routes: Routes = [
  {
    path: '',
    component: Accueil
  }
];
```

Dans `app.html`, j'utilise :

```html
<router-outlet></router-outlet>
```

Le `router-outlet` affiche le composant correspondant à la route active.

---

## 🎨 8. Personnalisation avec CSS

J'ai personnalisé l'interface dans :

```text
src/app/accueil/accueil.css
```

Le style utilisé comprend notamment :

- une mise en page centrée avec Flexbox
- un arrière-plan en dégradé
- une carte centrale
- un style personnalisé pour le titre
- un bouton avec effet au survol
- une ombre autour de la carte

---

## ▶️ 9. Exécution de l'application

Pour démarrer l'application Angular, j'ai utilisé :

```powershell
ng serve
```

L'application est disponible à l'adresse :

```text
http://localhost:4200/
```

La compilation s'est terminée correctement et l'application a été chargée dans le navigateur.

---

## ✅ 10. Résultat final

L'application affiche :

- le titre **Bienvenue INF1083**
- mon nom **Ahmed Islam Belkacemi**
- mon matricule **300147065**
- le bouton **Cliquez-moi**

\<p align="center">   \<img src="./images/01-application-angular.png" width="700"> \</p>

\<p align="center">   \<em>Figure 1 — Application Angular finale.\</em> \</p>

---

## 🖱️ Test du bouton

Lorsque je clique sur le bouton **Cliquez-moi**, la fonction `saluer()` affiche le message :

```text
Bonjour !
```

\<p align="center">
&#x20; \<img src="./images/02-bouton-bonjour.png" width="700">
\</p>

\<p align="center">
&#x20; \<em>Figure 2 — Test du bouton et affichage du message Bonjour !\</em>
\</p>

---

## ⚠️ Problème rencontré

Lors du premier lancement, l'application affichait une page blanche.

Le problème venait du fait que certains fichiers modifiés dans Visual Studio Code n'avaient pas encore été sauvegardés.

Après avoir enregistré les fichiers avec :

```text
Ctrl + S
```

Angular a recompilé automatiquement l'application et la page s'est affichée correctement.

---

## 📋 Résumé des étapes réalisées

Le projet **B300147065** a été :

- ✅ créé avec `ng new B300147065`
- ✅ configuré avec le routage Angular
- ✅ configuré avec CSS
- ✅ organisé avec un composant `Accueil`
- ✅ configuré avec du Data Binding
- ✅ configuré avec un événement `(click)`
- ✅ configuré avec une route principale
- ✅ personnalisé avec CSS
- ✅ exécuté avec `ng serve`
- ✅ testé dans le navigateur
- ✅ testé avec le bouton **Cliquez-moi**

---

## 📝 Conclusion

Ce laboratoire m'a permis de comprendre les bases d'Angular et le fonctionnement d'une application organisée avec des composants.

J'ai appris à créer un projet Angular, utiliser un composant, connecter TypeScript et HTML avec le Data Binding, gérer un événement, configurer le routage et personnaliser l'interface avec CSS.

J'ai également exécuté et testé l'application avec `ng serve` afin de vérifier son fonctionnement dans le navigateur.

---

\<p align="center">
&#x20; \<b>🚀 INF1083 — Angular | 300147065\</b>
\</p>
