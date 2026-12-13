# 🤡 Animations — INF1083

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Programme :** Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  

---

## 🎯 Objectif

Découvrir les deux grands types d'animations de NativeScript :

| Type | Où est-elle définie ? | Dans ce laboratoire |
|---|---|---|
| **Déclarative** (*CSS Animation*) | Dans une feuille de style, avec `@keyframes` | Le bouton `{N}` du composant **Home** passe du rouge au vert |
| **Impérative** (*code*) | Dans le code TypeScript du composant, avec `view.animate()` | L'image du composant **Browse** disparaît, se déplace, grossit et tourne |

Projet réalisé : **`b300154023`**

---

## 📁 Structure du travail

```text
6.Animations/300154023/
├── README.md
├── images/
└── b300154023/
    └── src/app/
        ├── home/
        │   ├── home.component.html     ← Button {N}
        │   ├── home.component.scss     ← @keyframes bgAnimation
        │   └── home.component.ts       ← styleUrls
        └── browse/
            ├── browse.component.html   ← AbsoluteLayout + Image #cible + Button Animate
            └── browse.component.ts     ← méthode animate()
```

Les dossiers `node_modules/`, `platforms/` et `hooks/` sont exclus par le `.gitignore` du projet.

---

## 🅰️ Création du projet

```powershell
ns create b300154023 --template @nativescript/template-drawer-navigation-ng
cd b300154023
code .
```

Le patron *drawer navigation* crée une application avec un **menu tiroir** (Home, Browse, Search, Featured, Settings), Angular et SASS.

---

## 🅱️ 1. Animation déclarative (CSS) — composant Home

### home.component.html

La ligne :

```html
<Label class="page__content-placeholder" text="<!-- Page content goes here -->"></Label>
```

est remplacée par :

```html
<Button text="{N}" class="background"></Button>
```

### home.component.scss (nouveau fichier)

```css
@keyframes bgAnimation {
  from {
    background-color: red;
  }
  to {
    background-color: green;
  }
}

.background {
  animation-name: bgAnimation;
  animation-duration: 2s;
  animation-fill-mode: forwards;
}
```

- `@keyframes bgAnimation` décrit les étapes : du rouge (`from`) au vert (`to`) ;
- `animation-duration: 2s` : l'animation dure 2 secondes ;
- `animation-fill-mode: forwards` : le bouton **reste vert** à la fin, au lieu de revenir à sa couleur d'origine.

### home.component.ts

On ajoute la propriété `styleUrls` pour associer la feuille de style au composant :

```typescript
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
  constructor() {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    // Init your component properties here.
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
```

### Résultat

L'animation démarre chaque fois que la page Home s'affiche. Captures prises pendant les 2 secondes de l'animation :

| ≈ 0,5 s | ≈ 1 s | Fin (≥ 2 s) |
|:---:|:---:|:---:|
| <img src="images/01-css-animation-debut.png" width="230"> | <img src="images/02-css-animation-milieu.png" width="230"> | <img src="images/03-css-animation-fin.png" width="230"> |

---

## 🅱️ 2. Animation impérative (code) — composant Browse

### browse.component.html

La ligne `page__content-placeholder` est remplacée par :

```html
<StackLayout>
  <AbsoluteLayout width="300" height="300" class="bg-primary m-15" borderRadius="20">
    <Image #cible src="res://logo" width="120" class="img-rounded"></Image>
  </AbsoluteLayout>
  <Button text="Animate" (tap)="animate(cible)" class="btn btn-primary btn-active"></Button>
</StackLayout>
```

- `#cible` est une **variable de référence de gabarit** : elle désigne l'élément `Image` ;
- `(tap)="animate(cible)"` est un **geste** (*gesture*) : toucher le bouton appelle `animate()` en lui passant l'image.

### browse.component.ts

```typescript
import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, View } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  constructor() {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    // Init your component properties here.
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  // In the template, Angular types #cible as a web HTMLElement; at runtime it is a NativeScript View
  animate(cible: unknown) {
    const view = cible as View
    const duration = 300
    view
      .animate({ opacity: 0, duration: duration })
      .then(() => view.animate({ opacity: 1, duration: duration }))
      .then(() => view.animate({ translate: { x: 200, y: 200 }, duration: duration }))
      .then(() => view.animate({ translate: { x: 0, y: 0 }, duration: duration }))
      .then(() => view.animate({ scale: { x: 5, y: 5 }, duration: duration }))
      .then(() => view.animate({ scale: { x: 1, y: 1 }, duration: duration }))
      .then(() => view.animate({ rotate: 180, duration: duration }))
      .then(() => view.animate({ rotate: 0, duration: duration }))
      .then(() => {
        console.log('Animation finished')
      })
      .catch((e) => {
        console.log(e.message)
      })
  }
}
```

`view.animate()` retourne une **Promise** : chaque `.then()` attend la fin de l'étape précédente. Les 8 étapes de 300 ms s'enchaînent donc :

| Étape | Propriété | Effet |
|---|---|---|
| 1 – 2 | `opacity: 0` puis `1` | L'image disparaît puis réapparaît |
| 3 – 4 | `translate: {x: 200, y: 200}` puis `{0, 0}` | Elle se déplace en bas à droite puis revient |
| 5 – 6 | `scale: {x: 5, y: 5}` puis `{1, 1}` | Elle grossit 5 fois puis reprend sa taille |
| 7 – 8 | `rotate: 180` puis `0` | Elle fait un demi-tour puis revient |

À la fin, la console affiche `Animation finished` ; en cas d'erreur, `.catch()` affiche le message.

### Résultat

| Avant | Translation | Agrandissement (×5) | Rotation |
|:---:|:---:|:---:|:---:|
| <img src="images/04-browse-avant.png" width="190"> | <img src="images/05-browse-translation.png" width="190"> | <img src="images/06-browse-agrandissement.png" width="190"> | <img src="images/07-browse-rotation.png" width="190"> |

Console après avoir touché **Animate** :

```text
CONSOLE LOG: Animation finished
```

---

## ▶️ Exécution

```powershell
ns run android
```

<img src="images/09-ns-run-android.png" alt="Compilation, installation et console" width="800">

Les 21 avertissements de webpack viennent des feuilles de style Sass du patron (`@import` est déprécié dans Dart Sass) et ne concernent pas mon code.

---

## ⚠️ Problèmes rencontrés et corrections

### 1. Erreur de compilation avec le code de l'énoncé

Avec `animate(view: View)`, comme dans le « Final Result », la compilation échoue :

<img src="images/08-erreur-htmlelement.png" alt="Erreur TS2345 HTMLElement / View" width="800">

```text
ERROR in src/app/browse/browse.component.html:15:43 - error TS2345:
Argument of type 'HTMLElement' is not assignable to parameter of type 'View'.
```

**Cause :** le compilateur Angular vérifie les types dans les gabarits. Il croit que `<Image #cible>` est une balise web et donne à `cible` le type `HTMLElement`. Dans NativeScript, c'est en réalité une `View` native.

**Correction :** la méthode reçoit la référence sans type précis (`unknown`) et la convertit en `View` :

```typescript
animate(cible: unknown) {
  const view = cible as View
  ...
}
```

Le gabarit reste identique à celui de l'énoncé : `(tap)="animate(cible)"`.

### 2. `res://icon` n'existe pas dans ce patron

Les ressources Android du patron *drawer navigation* contiennent `logo.png`, mais pas d'image `icon`. Avec `src="res://icon"`, l'image serait vide et l'animation invisible. J'ai donc utilisé **`res://logo`** (le logo NativeScript), avec une largeur de 120 pour qu'il tienne dans le carré de 300 × 300.

### 3. Fichier temporaire verrouillé pendant la compilation

Comme dans les laboratoires précédents, l'antivirus verrouillait parfois `platforms\tempPlugin\core\build.gradle`. **Solution :** arrêter les processus Gradle, supprimer `platforms\tempPlugin` et relancer `ns run android`.

---

## 🧠 Commandes utilisées

| Commande | Utilité |
|---|---|
| `ns create b300154023 --template @nativescript/template-drawer-navigation-ng` | Créer le projet avec menu tiroir |
| `code .` | Ouvrir le projet dans VS Code |
| `ns run android` | Compiler et lancer sur l'émulateur |
| `adb logcat -s JS` | Lire les `console.log` de l'application |

---

## 📝 Conclusion

Ce laboratoire m'a permis de comparer deux façons d'animer une interface NativeScript. L'animation **déclarative** est simple : quelques lignes de CSS (`@keyframes`) suffisent, et elle démarre automatiquement. L'animation **impérative** donne plus de contrôle : le code enchaîne plusieurs effets (opacité, déplacement, échelle, rotation) avec des Promises, et l'animation est déclenchée par un geste de l'utilisateur. J'ai aussi appris à corriger une erreur de typage entre Angular et NativeScript.

---

**INF1083 — Animations | 300154023**
