<p align="center">
  <img src="images/banner.png" alt="Bannière Angular – INF1083" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22.3-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular">
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node.js-26-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" alt="RxJS">
  <img src="https://img.shields.io/badge/Statut-Terminé-2EA44F?style=for-the-badge" alt="Statut">
</p>

<table align="center">
  <tr>
    <th>👤 Étudiant</th>
    <th>🆔 Numéro</th>
    <th>📚 Cours</th>
    <th>📅 Session</th>
  </tr>
  <tr align="center">
    <td>Walid Lahsaien</td>
    <td><b>300156615</b></td>
    <td>INF1083</td>
    <td>Automne 2026</td>
  </tr>
</table>

---

## 📑 Table des matières

1. [🎯 Objectif](#-objectif)
2. [🧰 Installation](#-installation)
3. [🏗️ Création du projet](#️-création-du-projet)
4. [📁 Structure du dépôt](#-structure-du-dépôt)
5. [🧩 Le composant `accueil`](#-le-composant-accueil)
6. [🖼️ Résultat et captures d'écran](#️-résultat-et-captures-décran)
7. [▶️ Exécuter le projet](#️-exécuter-le-projet)
8. [🧩 Difficultés rencontrées](#-difficultés-rencontrées)
9. [🧠 Ce que j'ai appris](#-ce-que-jai-appris)

---

## 🎯 Objectif

> Comprendre le rôle d'**Angular**, installer **Angular CLI**, créer une application, comprendre les **composants**, utiliser le **data binding**, les **évènements** et les **directives**, puis créer une interface moderne.

```mermaid
flowchart LR
    A[🧰 Node.js<br/>+ Angular CLI] --> B[🏗️ ng new]
    B --> C[🧩 ng g c accueil]
    C --> D[🔗 Data binding<br/>Évènements<br/>Directives]
    D --> E[🎨 Style CSS]
    E --> F[🚀 ng serve]
    style A fill:#3178C6,color:#fff,stroke:#fff
    style B fill:#DD0031,color:#fff,stroke:#fff
    style C fill:#7c3aed,color:#fff,stroke:#fff
    style D fill:#16a34a,color:#fff,stroke:#fff
    style E fill:#ea580c,color:#fff,stroke:#fff
    style F fill:#1f6feb,color:#fff,stroke:#fff
```

---

## 🧰 Installation

```powershell
choco install nodejs-lts -y
node --version
npm --version
npm install -g @angular/cli
ng version
```

### Versions installées

| 🛠️ Outil | 📦 Version |
|---|---|
| Angular CLI | 22.3.1 |
| Angular | 22.3.3 |
| Node.js | 26.13.0 |
| Gestionnaire de paquets | npm 12.2.3 |
| TypeScript | 6.0.3 |
| RxJS | 7.8.2 |
| Système | Windows 11 (win32 x64) |

---

## 🏗️ Création du projet

Dans mon répertoire 🆔 :

```powershell
cd 3.Angular\300156615
ng new B300156615 --routing --style=css --skip-git
cd B300156615
ng serve
```

| ❓ Question | ✅ Réponse |
|---|---|
| Routage (routing) | Oui |
| Format des styles | CSS |
| Statistiques d'utilisation | Oui |
| SSR / SSG | Oui |
| Outils d'IA | None |

> [!NOTE]
> J'ai ajouté `--skip-git` pour éviter qu'Angular crée un deuxième dépôt Git à l'intérieur du dépôt du cours.

L'application est disponible sur **http://localhost:4200**.

---

## 📁 Structure du dépôt

```text
3.Angular/300156615/
├── 📄 README.md
├── 🖼️ images/
└── 📦 B300156615/                  ← projet Angular
    ├── angular.json
    ├── package.json
    └── src/
        ├── index.html
        ├── main.ts
        ├── styles.css
        └── app/
            ├── app.ts
            ├── app.html
            ├── app.css
            └── accueil/            ← mon composant
                ├── accueil.ts
                ├── accueil.html
                ├── accueil.css
                └── accueil.spec.ts
```

---

## 🧩 Le composant `accueil`

Création avec Angular CLI :

```powershell
ng g c accueil
```

### `accueil.ts` : la logique

```ts
export class Accueil {
  titre = 'Bienvenue INF1083';
  nom = 'Prof';
  connecte = true;
  noms = ['Alice', 'Bob', 'Charlie'];
  compteur = 0;
  message = '';

  saluer() {
    this.compteur++;
    this.message = 'Bonjour ' + this.nom + ' !';
  }

  basculer() {
    this.connecte = !this.connecte;
  }

  ajouter(valeur: string) {
    const v = valeur.trim();
    if (v) {
      this.noms = [...this.noms, v];
    }
  }

  supprimer(n: string) {
    this.noms = this.noms.filter(x => x !== n);
  }
}
```

### Concepts mis en pratique

| 🧠 Concept | 💻 Syntaxe utilisée | 📝 Rôle |
|---|---|---|
| Interpolation | `{{ titre }}` | Affiche une donnée TypeScript dans le HTML |
| Liaison de propriété | `[value]="nom"` | Lie une valeur à un élément |
| Évènement | `(click)="saluer()"` | Appelle une méthode au clic |
| Condition | `@if (connecte) { ... }` | Affiche un bloc selon une condition |
| Liste | `@for (n of noms; track n) { ... }` | Répète un élément pour chaque nom |
| Style | `accueil.css` | Met en forme le composant |

> [!IMPORTANT]
> Dans Angular récent, `@if` et `@for` remplacent les directives `*ngIf` et `*ngFor` du cours. Elles font la même chose et n'ont pas besoin d'être importées.

---

## 🖼️ Résultat et captures d'écran

### 1️⃣ Installation et création du projet

<table>
  <tr>
    <th align="center">ang1 – Création avec <code>ng new</code></th>
    <th align="center">ang2 – Serveur <code>ng serve</code> démarré</th>
  </tr>
  <tr>
    <td><img src="images/ang1.png" alt="ang1 : ng new" width="100%"></td>
    <td><img src="images/ang2.png" alt="ang2 : ng serve" width="100%"></td>
  </tr>
</table>

<table>
  <tr>
    <th align="center">ang3 – Page Angular par défaut</th>
    <th align="center">ang7 – Versions avec <code>ng version</code></th>
  </tr>
  <tr>
    <td><img src="images/ang3.png" alt="ang3 : page par défaut" width="100%"></td>
    <td><img src="images/ang7.png" alt="ang7 : ng version" width="100%"></td>
  </tr>
</table>

### 2️⃣ Premier composant

<table>
  <tr>
    <th align="center">ang4 – <code>ng g c accueil</code></th>
    <th align="center">ang5 – Titre « Bienvenue INF1083 »</th>
  </tr>
  <tr>
    <td><img src="images/ang4.png" alt="ang4 : création du composant" width="100%"></td>
    <td><img src="images/ang5.png" alt="ang5 : première version de la page" width="100%"></td>
  </tr>
</table>

### 3️⃣ Interface finale

**ang6 – Interface avec bannière, statistiques et quatre cartes**

<p align="center">
  <img src="images/ang6.png" alt="ang6 : interface finale" width="90%">
</p>

Cette interface est interactive : chaque carte illustre un concept du cours.

| 🃏 Carte | ⚙️ Fonctionnalité |
|---|---|
| 🔗 Data binding | Le nom saisi s'affiche en direct |
| 🖱️ Évènement | Chaque clic augmente le compteur de la bannière |
| 📋 Condition | Le statut bascule entre « Connecté » et « Déconnecté » |
| 📃 Liste | Ajout et suppression de noms |

---

## ▶️ Exécuter le projet

```powershell
cd 3.Angular\300156615\B300156615
npm install
ng serve
```

- `npm install` télécharge les dépendances (le dossier `node_modules` n'est pas dans GitHub).
- `ng serve` démarre le serveur de développement sur `http://localhost:4200`.

---

## 🧩 Difficultés rencontrées

| ❌ Problème | 🔍 Cause | ✅ Solution |
|---|---|---|
| `*ngIf` et `*ngFor` du cours | Angular récent utilise une nouvelle syntaxe | Utiliser `@if` et `@for` |
| Nom de classe `AccueilComponent` | Angular récent nomme la classe `Accueil` | Importer `Accueil` dans `app.ts` |
| Page par défaut trop chargée | `app.html` contenait un modèle d'exemple | Remplacer tout par `<app-accueil />` |
| Dépôt Git imbriqué | `ng new` crée un dépôt Git par défaut | Option `--skip-git` |

---

## 🧠 Ce que j'ai appris

- 🏗️ Angular organise une application en **composants** réutilisables.
- 🔗 Le **data binding** relie les données TypeScript à l'interface HTML.
- 🖱️ Les **évènements** `(click)` appellent des méthodes du composant.
- 📋 Les blocs **`@if`** et **`@for`** affichent des éléments selon l'état des données.
- 🎨 Chaque composant a son propre fichier **CSS**.
- 🧰 **Angular CLI** génère le projet et les composants (`ng new`, `ng g c`, `ng serve`).

---

<p align="center">
  <i>Rapport rédigé par <b>300156615</b> · INF1083 – Collège Boréal</i>
</p>
