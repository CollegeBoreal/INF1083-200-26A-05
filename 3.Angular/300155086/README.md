# 🕵️ Dossier Noir — Introduction à Angular

![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

| | |
|---|---|
| **Étudiant** | Tarek Akli |
| **Matricule** | 300155086 |
| **GitHub** | [ynsakliii](https://github.com/ynsakliii) |
| **Cours** | INF1083 — Développement d'applications |
| **Session** | Automne 2026 |
| **Projet** | `B300155086` |

---

## 📑 Table des matières

1. [Objectif](#-objectif)
2. [Structure du projet](#-structure-du-projet)
3. [Exécuter le projet](#️-exécuter-le-projet)
4. [Étapes de réalisation](#️-étapes-de-réalisation)
5. [Le code de l'application](#️-le-code-de-lapplication)
6. [Résultat](#-résultat)
7. [Notions mises en pratique](#-notions-mises-en-pratique)
8. [Difficultés rencontrées](#-difficultés-rencontrées)
9. [Conclusion](#-conclusion)

---

## 🎯 Objectif

Créer une application **Angular** multi-pages sur le thème d'une enquête policière, **Dossier Noir**, et y mettre en pratique les notions du cours : composants, data binding, routage, évènements et style CSS.

L'utilisateur joue le rôle d'un détective : il consulte les **suspects**, les **indices**, les **interrogatoires** et les **preuves** de l'*affaire Alexandre Martin*, puis rend son **verdict**.

---

## 📂 Structure du projet

```text
3.Angular/300155086/
├── README.md
├── images/
└── B300155086/
    └── src/
        ├── styles.css                  ← styles globaux (thème sombre)
        └── app/
            ├── app.ts / app.html       ← structure + <router-outlet>
            ├── app.routes.ts           ← 🛣️ routage
            ├── app.config.ts           ← configuration de l'application
            ├── navigation/             ← 🧭 barre de navigation
            ├── accueil/                ← 🏠 page d'accueil
            ├── suspects/               ← 👤 suspects
            ├── indices/                ← 🔎 indices
            ├── interrogatoires/        ← 🗣️ interrogatoires
            ├── preuves/                ← 🧾 preuves
            └── verdict/                ← ⚖️ verdict final
```

---

## ▶️ Exécuter le projet

```powershell
cd 3.Angular\300155086\B300155086
npm install
ng serve
```

Puis ouvrir **http://localhost:4300**.

---

## 🏗️ Étapes de réalisation

### 📦 1. Installation d'Angular CLI

```powershell
npm install -g @angular/cli
ng version
```

<img src="images/01-ng-version.png" width="70%" alt="Résultat de la commande ng version">

### 🏗️ 2. Création du projet

```powershell
cd 3.Angular\300155086
ng new B300155086
```

<img src="images/02-ng-new.png" width="70%" alt="Création du projet avec ng new">

### 🧩 3. Création des composants

```powershell
cd B300155086
ng generate component accueil
ng generate component navigation
ng generate component suspects
ng generate component indices
ng generate component interrogatoires
ng generate component preuves
ng generate component verdict
```

<img src="images/03-ng-generate.png" width="70%" alt="Génération des composants avec ng generate">

### 🖥️ 4. Démarrage du serveur de développement

```powershell
ng serve
```

<img src="images/04-ng-serve.png" width="70%" alt="Démarrage du serveur avec ng serve">

Page par défaut générée par Angular, avant la personnalisation :

<img src="images/05-page-defaut.png" width="60%" alt="Page par défaut d'Angular">

---

## ✍️ Le code de l'application

### 🛣️ Routage — `app.routes.ts`

Chaque page est associée à une URL :

| URL | Composant |
|---|---|
| `/` | Accueil |
| `/suspects` | Suspects |
| `/indices` | Indices |
| `/interrogatoires` | Interrogatoires |
| `/preuves` | Preuves |
| `/verdict` | Verdict |

Les pages s'affichent dans la balise `<router-outlet>` du composant principal.

### 🧭 Navigation — `navigation.html` / `navigation.ts`

La barre de navigation utilise `routerLink` pour changer de page sans recharger l'application, et `routerLinkActive` pour mettre en évidence la page courante.

```html
<a class="nav-link" routerLink="/suspects" routerLinkActive="active">Suspects</a>
```

```typescript
@Component({
  selector: 'app-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css'
})
export class Navigation {}
```

### 🔄 Data binding — `accueil.ts` / `accueil.html`

Les données sont définies dans la classe du composant et affichées dans le template avec l'interpolation `{{ }}`.

```typescript
export class Accueil {
  titre = 'DOSSIER NOIR';
  affaire = 'Affaire Alexandre Martin';
  description =
    "Un entrepreneur a été retrouvé sans vie dans son bureau. Trois suspects sont impliqués. Examinez les indices et trouvez le coupable.";
}
```

```html
<h1>{{ titre }}</h1>
<h2>{{ affaire }}</h2>
<p>{{ description }}</p>
```

### ⚖️ Verdict — `verdict.ts` / `verdict.html`

L'utilisateur choisit un suspect dans une liste déroulante puis clique sur **Résoudre l'affaire**. L'application indique s'il a identifié le coupable et affiche son **score sur 100**.

### 🎨 Style CSS

- **`styles.css`** : thème sombre « film noir » avec variables CSS (`:root`), typographie *Playfair Display* pour les titres, dégradé rouge sur le titre principal et arrière-plan avec lueur rouge.
- **`navigation.css`** : barre translucide avec effet de flou, lien actif surligné et animation au survol.
- Chaque composant possède aussi sa propre feuille de style.

---

## ✅ Résultat

### 🏠 Page Accueil

<img src="images/06-accueil.png" width="70%" alt="Page Accueil">

### 👤 Page Suspects

Présentation des suspects de l'affaire Alexandre Martin.

<img src="images/07-suspect.png" width="70%" alt="Page Suspects">

### ⚖️ Page Verdict

Choix du suspect, clic sur **Résoudre l'affaire** et affichage du résultat avec le score.

<img src="images/08-verdict.png" width="70%" alt="Page Verdict">

---

## 📋 Notions mises en pratique

| Notion | Où ? |
|---|---|
| 🧩 Composants | `Accueil`, `Navigation`, `Suspects`, `Indices`, `Interrogatoires`, `Preuves`, `Verdict` |
| 🔄 Interpolation `{{ }}` | `titre`, `affaire`, `description` |
| 🛣️ Routage | `app.routes.ts`, `routerLink`, `<router-outlet>` |
| 🔗 `routerLinkActive` | page courante surlignée dans la navigation |
| 🖱️ Évènements | bouton **Résoudre l'affaire** |
| 🎨 CSS | styles globaux et styles par composant |

---

## 🧗 Difficultés rencontrées

| Problème | Solution |
|---|---|
| **TS2339** : `titre`, `affaire` et `description` n'existent pas sur `Accueil` | Les propriétés étaient utilisées dans le template mais absentes de la classe : je les ai déclarées dans `accueil.ts` et enregistré le fichier. |
| **NG8002** : `routerLinkActiveOptions` n'est pas une propriété connue de `a` | `RouterLinkActive` n'était pas dans les `imports` du composant `Navigation` : je l'ai ajouté. |
| **Port 4200 déjà utilisé** | Un ancien `ng serve` tournait en arrière-plan : je l'ai arrêté avant de relancer le serveur. |

---

## 📝 Conclusion

Ce laboratoire m'a permis de créer une application Angular de plusieurs pages, de comprendre le rôle des composants et du data binding, de naviguer entre les pages avec le routeur et de personnaliser l'apparence avec CSS. Les erreurs rencontrées m'ont aussi appris à lire les messages du compilateur Angular et à les corriger.

---

<p align="center"><b>🕵️ INF1083 — Angular | 300155086 | Tarek Akli</b></p>
