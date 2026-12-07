# Labo 6 — Animations avec NativeScript et Angular

| Information | Détail |
|---|---|
| Étudiante | Malika Haddadi |
| Matricule | 300156967 |
| Cours | INF1083 — Développement d’applications mobiles |
| Projet | `b300156967` |
| Modèle NativeScript | `@nativescript/template-drawer-navigation-ng` |
| Dossier de remise | `6.Animation/300156967/` |

## 1. Objectif

Ce laboratoire explore deux façons d’animer l’interface d’une application NativeScript. Sur l’écran **Home**, une animation CSS modifie automatiquement la couleur d’un bouton. Sur l’écran **Browse**, une méthode TypeScript enchaîne plusieurs effets sur le logo NativeScript après un appui sur **Animate**.

## 2. Création du projet

Le modèle avec menu latéral fournit les écrans **Home** et **Browse**. Pour créer le projet, exécuter la commande suivante depuis le dossier de remise.

```bash
ns create b300156967 --template @nativescript/template-drawer-navigation-ng
```

L’environnement de référence comprend NativeScript CLI 9.1.1, Node.js 24.21.0, le SDK Android et l’émulateur `Medium_Phone`.

## 3. Home — Transition de couleur en CSS

Dans `src/app/home/home.component.html`, le `Label` initial est remplacé par un bouton auquel on applique la classe `background`.

```html
<Button text="{N}" class="background"></Button>
```

Dans `src/app/home/home.component.scss`, les images clés définissent la couleur de départ et celle d’arrivée. L’animation dure deux secondes et `forwards` maintient le dernier état après la transition.

```scss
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

Pour associer la feuille de style à l’écran, ajouter cette propriété au décorateur `@Component` dans `home.component.ts`.

```typescript
styleUrls: ['./home.component.scss'],
```

Au chargement de **Home**, le bouton passe du rouge au vert, puis conserve sa couleur finale.

![Écran Home avec le bouton vert après la transition](images/ca6db675-8880-4180-8c2c-6420e965350f.png)

## 4. Browse — Animation du logo en TypeScript

Dans `src/app/browse/browse.component.html`, un `AbsoluteLayout` bleu de **300 × 300** contient le logo NativeScript. La référence `#cible` permet de transmettre l’image à la méthode `animate()` au moment où l’utilisateur touche le bouton.

```html
<StackLayout>
  <AbsoluteLayout
    width="300"
    height="300"
    backgroundColor="#29B6E8"
    borderRadius="20">
    <Image #cible src="res://logo" width="100" height="100"></Image>
  </AbsoluteLayout>

  <Button text="Animate" (tap)="animate(cible)"></Button>
</StackLayout>
```

Dans `src/app/browse/browse.component.ts`, chaque appel à `animate()` renvoie une promesse. Les appels sont chaînés avec `.then()` afin que chaque effet commence à la fin du précédent.

```typescript
animate(view: any): void {
  view
    .animate({ opacity: 0, duration: 300 })
    .then(() => view.animate({ opacity: 1, duration: 300 }))
    .then(() => view.animate({ translate: { x: 200, y: 200 }, duration: 300 }))
    .then(() => view.animate({ translate: { x: 0, y: 0 }, duration: 300 }))
    .then(() => view.animate({ scale: { x: 5, y: 5 }, duration: 300 }))
    .then(() => view.animate({ scale: { x: 1, y: 1 }, duration: 300 }))
    .then(() => view.animate({ rotate: 180, duration: 300 }))
    .then(() => view.animate({ rotate: 0, duration: 300 }))
    .then(() => console.log('Animation finished'))
    .catch((error) => console.log(error.message))
}
```

| Effet | Comportement attendu |
|---|---|
| Opacité | Le logo disparaît, puis réapparaît. |
| Déplacement | Le logo se déplace en diagonale, puis revient à sa position initiale. |
| Échelle | Le logo atteint cinq fois sa taille initiale, puis retrouve sa taille normale. |
| Rotation | Le logo tourne de 180°, puis revient à 0°. |

![Écran Browse avec le logo NativeScript avant l’animation](images/browse.png)

## 5. Exécution sur Android

Depuis la racine du dépôt, ouvrir le dossier du projet et lancer l’application sur l’émulateur Android.

```bash
cd 6.Animation/300156967/b300156967
ns run android
```

## 6. Vérifications

| Test | Résultat attendu |
|---|---|
| Compilation | L’application se compile sans erreur. |
| Écran Home | Le bouton passe du rouge au vert en deux secondes et reste vert. |
| Menu latéral | Le bouton ☰ permet d’accéder à l’écran **Browse**. |
| Écran Browse | Un appui sur **Animate** lance les quatre effets dans l’ordre. |
| Console | Le message `Animation finished` s’affiche à la fin de la séquence. |

Les 21 avertissements mentionnés dans le relevé initial concernent des fonctions Sass dépréciées du thème, notamment `@import` et `map-get`.

## 7. Dépannage

| Symptôme | Solution utilisée dans le laboratoire |
|---|---|
| Le HTML, le SCSS et le TypeScript se retrouvent dans les mauvais fichiers. | Repartir d’un projet propre et écrire le contenu dans les fichiers correspondants. PowerShell permet d’écrire les blocs multilignes avec `Set-Content`. |
| La compilation affiche `TS2345` sur la référence `#cible`. | Le vérificateur du gabarit traite la référence comme un `HTMLElement`. L’extrait ci-dessus utilise `animate(view: any)` et retire l’import de `View` devenu inutile. |
| La zone bleue s’affiche, mais le logo reste invisible. | Utiliser `res://logo`, présent dans le modèle utilisé, et indiquer une taille de `100 × 100`. |
| QEMU signale des DLL manquantes au démarrage. | Dans l’environnement de référence, le problème a été résolu en copiant les DLL manquantes vers `emulator/qemu/windows-x86_64/` sans écraser les fichiers existants. |
| `adb` indique que l’émulateur est `offline`. | Effectuer un démarrage à froid avec `emulator.exe -avd Medium_Phone -no-snapshot-load`, puis relancer l’application. |

## 8. Structure de la remise

```text
6.Animation/300156967/
├── README.md
├── images/
│   ├── accueil.png
│   └── browse.png
└── b300156967/
    └── src/app/
        ├── home/
        │   ├── home.component.html
        │   ├── home.component.scss
        │   └── home.component.ts
        └── browse/
            ├── browse.component.html
            └── browse.component.ts
```
