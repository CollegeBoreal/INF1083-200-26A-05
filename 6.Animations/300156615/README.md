<div align="center">

<img src="images/banner.png" alt="Bannière Labo 6 Animations" width="100%">

<br>

![NativeScript](https://img.shields.io/badge/NativeScript-9.1-3d5afe?style=for-the-badge&logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-dd0031?style=for-the-badge&logo=angular&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-Animations-cc6699?style=for-the-badge&logo=sass&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-API%2037-3ddc84?style=for-the-badge&logo=android&logoColor=white)
![Statut](https://img.shields.io/badge/Statut-Termin%C3%A9%20%E2%9C%94-2e7d32?style=for-the-badge)

### 🤡 Labo 6 : animations déclaratives et impératives

| 👤 Étudiant | 🆔 ID | 📚 Cours | 🏫 Établissement | 🗓️ Session |
|:---:|:---:|:---:|:---:|:---:|
| **Walid Lahsaien** | **300156615** | INF1083 – Développement d'applications | Collège Boréal | Automne 2026 |

</div>

---

## 📑 Table des matières

| | Section |
|:---:|---|
| 🎯 | [Objectif](#-objectif) |
| 🧭 | [Deux types d'animations](#-deux-types-danimations) |
| 🧰 | [Environnement](#-environnement) |
| 🗂️ | [Structure du projet](#️-structure-du-projet) |
| 🛠️ | [Étapes de réalisation](#️-étapes-de-réalisation) |
| 💻 | [Code final](#-code-final) |
| 📱 | [Résultats](#-résultats) |
| ⚠️ | [Différences avec le cours et difficultés](#️-différences-avec-le-cours-et-difficultés) |
| 🧠 | [Concepts à retenir](#-concepts-à-retenir) |
| ✅ | [Conclusion](#-conclusion) |

---

## 🎯 Objectif

> Découvrir les **animations** dans NativeScript avec Angular, à travers deux approches.

| ✔ | Élément demandé |
|:---:|---|
| ✅ | **Animation déclarative (CSS)** : un bouton `{N}` qui passe du rouge au vert (`@keyframes`) |
| ✅ | **Animation impérative (code)** : une image animée avec `view.animate()` (opacité, déplacement, échelle, rotation) |
| ✅ | Projet créé avec le gabarit **drawer-navigation** (menu latéral) |

---

## 🧭 Deux types d'animations

```mermaid
flowchart TB
    A["🤡 Animations<br/>NativeScript"] --> B["🎨 Déclarative<br/>CSS Animation"]
    A --> C["⌨️ Impérative<br/>dans le code"]
    B --> B1["home.component.scss<br/>@keyframes bgAnimation"]
    B --> B2["Composant Home<br/>bouton {N}"]
    C --> C1["browse.component.ts<br/>view.animate()"]
    C --> C2["Composant Browse<br/>image + bouton Animate"]
```

| | 🎨 Déclarative | ⌨️ Impérative |
|---|---|---|
| **Où ?** | Fichier de style `.scss` | Code TypeScript du composant |
| **Comment ?** | `@keyframes`, `animation-name`, `animation-duration` | `view.animate({...}).then(...)` |
| **Déclenchement** | Automatique à l'affichage | Au toucher d'un bouton (`tap`) |
| **Utile pour** | Effets simples et répétables | Enchaînements contrôlés par le code |

### Enchaînement de l'animation impérative

```mermaid
flowchart LR
    S(["tap Animate"]) --> A["opacité 0"] --> B["opacité 1"] --> C["translate 200,200"] --> D["translate 0,0"] --> E["scale 5"] --> F["scale 1"] --> G["rotate 180"] --> H["rotate 0"] --> Z(["Animation finished"])
```

> Chaque étape dure **300 ms** et s'exécute après la fin de la précédente (`.then`). Durée totale : environ **2,4 s**.

---

## 🧰 Environnement

| 🔧 Outil | 📌 Détail |
|---|---|
| Système | Windows 11 + PowerShell |
| NativeScript CLI | 9.1.x |
| Gabarit | `@nativescript/template-drawer-navigation-ng` |
| Angular | 22 (modules `NgModule`) |
| Menu latéral | `nativescript-ui-sidedrawer` |
| Java | JDK 21 (Temurin) |
| Émulateur | `Medium_Phone_API_37.0` (Android) |
| Identifiant de l'app | `org.nativescript.b300156615` |

---

## 🗂️ Structure du projet

```text
6.Animations/
└── 300156615/
    ├── README.md
    ├── images/                         ← captures d'écran
    └── b300156615/
        ├── nativescript.config.ts
        ├── package.json
        └── src/app/
            ├── home/
            │   ├── home.component.html   ← bouton {N}
            │   ├── home.component.scss   ← @keyframes (nouveau)
            │   └── home.component.ts     ← + styleUrls
            └── browse/
                ├── browse.component.html ← image #cible + bouton Animate
                └── browse.component.ts   ← méthode animate()
```

---

## 🛠️ Étapes de réalisation

### 1️⃣ Créer le dossier et le projet

```powershell
cd C:\Users\lahsa\Documents\INF1083-200-26A-05
mkdir 6.Animations\300156615\images
cd 6.Animations\300156615
ns create b300156615 --template @nativescript/template-drawer-navigation-ng
```

<div align="center">
<img src="images/an1.png" alt="Création du projet" width="80%">
<br><sub>📸 <code>Project b300156615 was successfully created</code></sub>
</div>

### 2️⃣ Animation déclarative (composant Home)

1. Remplacer le contenu de la page par un bouton : `<Button text="{N}" class="background">`.
2. Créer `home.component.scss` avec le `@keyframes bgAnimation` (rouge → vert).
3. Référencer le fichier dans `home.component.ts` avec `styleUrls: ['./home.component.scss']`.

### 3️⃣ Animation impérative (composant Browse)

1. Remplacer le contenu de la page par une image `#cible` dans un `AbsoluteLayout`, et un bouton **Animate**.
2. Ajouter la méthode `animate(view)` qui enchaîne les animations avec `.then(...)`.

### 4️⃣ Lancer l'application

```powershell
cd b300156615
ns run android
```

---

## 💻 Code final

<details open>
<summary><b>🎨 home/home.component.html</b></summary>

```html
<ActionBar class="action-bar">
  <NavigationButton visibility="hidden"></NavigationButton>
  <GridLayout columns="50, *">
    <Label class="action-bar-title" text="Home" colSpan="2"></Label>

    <Label class="fas" text="&#xf0c9;" (tap)="onDrawerButtonTap()"></Label>
  </GridLayout>
</ActionBar>

<GridLayout class="page__content">
  <Button text="{N}" class="background"></Button>
</GridLayout>
```
</details>

<details open>
<summary><b>🎨 home/home.component.scss</b></summary>

```scss
@keyframes bgAnimation {
    from { background-color: red; }
    to { background-color: green; }
}

.background {
    animation-name: bgAnimation;
    animation-duration: 2s;
    animation-fill-mode: forwards;

    height: 200;
    margin: 24;
    border-radius: 20;
    color: white;
    font-size: 48;
    font-weight: bold;
    vertical-align: middle;
}
```
</details>

<details>
<summary><b>📄 home/home.component.ts</b></summary>

```ts
import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
```
</details>

<details open>
<summary><b>⌨️ browse/browse.component.html</b></summary>

```html
<ActionBar class="action-bar">
  <NavigationButton visibility="hidden"></NavigationButton>
  <GridLayout columns="50, *">
    <Label class="action-bar-title" text="Browse" colSpan="2"></Label>

    <Label class="fas" text="&#xf0c9;" (tap)="onDrawerButtonTap()"></Label>
  </GridLayout>
</ActionBar>

<StackLayout class="page__content">
  <AbsoluteLayout width="300" height="300" class="bg-primary m-15" borderRadius="20">
    <Image #cible src="res://logo" width="300" height="300" stretch="aspectFit"></Image>
  </AbsoluteLayout>
  <Button text="Animate" (tap)="animate(cible)" class="btn btn-primary btn-active"></Button>
</StackLayout>
```
</details>

<details open>
<summary><b>⌨️ browse/browse.component.ts</b></summary>

```ts
import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, View } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  animate(view: any) {
    // La référence de template peut être la vue ou un ElementRef selon la version
    const target: View = (view as any).nativeElement ?? view
    const duration = 300
    target
      .animate({ opacity: 0, duration: duration })
      .then(() => target.animate({ opacity: 1, duration: duration }))
      .then(() => target.animate({ translate: { x: 200, y: 200 }, duration: duration }))
      .then(() => target.animate({ translate: { x: 0, y: 0 }, duration: duration }))
      .then(() => target.animate({ scale: { x: 5, y: 5 }, duration: duration }))
      .then(() => target.animate({ scale: { x: 1, y: 1 }, duration: duration }))
      .then(() => target.animate({ rotate: 180, duration: duration }))
      .then(() => target.animate({ rotate: 0, duration: duration }))
      .then(() => {
        console.log('Animation finished')
      })
      .catch((e) => {
        console.log(e.message)
      })
  }
}
```
</details>

---

## 📱 Résultats

### 🎨 Animation déclarative : page Home

<div align="center">
<img src="images/an2.png" alt="Home : bouton vert" width="80%">
<br><sub>🟢 Le bouton <code>{N}</code> est passé du rouge au vert en 2 secondes (état final conservé par <code>animation-fill-mode: forwards</code>)</sub>
</div>

### 📂 Menu latéral (drawer)

<div align="center">
<img src="images/menu.png" alt="Menu latéral" width="40%">
<br><sub>☰ Navigation vers <b>Browse</b> depuis le menu latéral</sub>
</div>

### ⌨️ Animation impérative : page Browse

<table>
<tr>
<td align="center" width="50%"><img src="images/an3.png" alt="Browse au repos"><br><sub>1️⃣ Avant : image et bouton <b>Animate</b></sub></td>
<td align="center" width="50%"><img src="images/an4.png" alt="Browse pendant l'animation"><br><sub>2️⃣ Pendant : l'image se déplace (<code>translate</code>)</sub></td>
</tr>
</table>

> [!TIP]
> ✅ **Résultat obtenu :** l'animation CSS s'exécute automatiquement sur Home, et l'animation en code s'enchaîne étape par étape sur Browse après un appui sur **Animate**.

---

## ⚠️ Différences avec le cours et difficultés

| # | 🐞 Situation | 🔍 Explication | 🛠️ Solution |
|:---:|---|---|---|
| 1 | Erreur de compilation sur `animate(cible)` | Angular type `#cible` comme un `HTMLElement` alors que la méthode attendait un `View` (typage strict des templates) | Paramètre `view: any`, puis conversion en `View` dans la méthode |
| 2 | `src="res://icon"` du cours | Cette ressource n'existe plus dans les gabarits récents | Utilisation de `res://logo`, présent dans `App_Resources` |
| 3 | Icône décorative du gabarit qui chevauche le contenu | Le `GridLayout` empile ses enfants | Icône retirée, contenu remplacé |
| 4 | Même identifiant d'application que le labo 5 (`org.nativescript.b300156615`) | Le dernier projet installé remplace l'autre dans l'émulateur | Relancer `ns run android` depuis le bon dossier |
| 5 | Fenêtre de l'émulateur coupée | La fenêtre dépasse l'écran | Navigation avec `adb shell input tap` et captures avec `adb shell screencap` |

---

## 🧠 Concepts à retenir

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Propriétés CSS d'animation

| Propriété | Rôle |
|---|---|
| `@keyframes` | Définit les étapes |
| `animation-name` | Nom de l'animation |
| `animation-duration` | Durée (`2s`) |
| `animation-fill-mode` | `forwards` garde l'état final |

</td>
<td width="50%" valign="top">

### ⌨️ Propriétés de `view.animate()`

| Propriété | Effet |
|---|---|
| `opacity` | Transparence |
| `translate` | Déplacement `{x, y}` |
| `scale` | Agrandissement `{x, y}` |
| `rotate` | Rotation en degrés |
| `duration` | Durée en ms |

</td>
</tr>
</table>

> 💡 `view.animate()` retourne une **promesse** : `.then()` enchaîne l'étape suivante et `.catch()` gère les erreurs.

---

## ✅ Conclusion

Ce labo présente deux façons d'animer une interface NativeScript :

- 🎨 **CSS** : simple, déclaratif, appliqué automatiquement via `@keyframes` ;
- ⌨️ **Code** : `view.animate()` offre un contrôle total sur l'enchaînement (opacité, déplacement, échelle, rotation) ;
- 🔗 `styleUrls` relie un composant à son fichier `.scss` ;
- 🧩 les références de template (`#cible`) permettent de passer une vue au code du composant.

<div align="center">

**🎉 Labo 6 terminé — Walid Lahsaien · 300156615**

</div>
