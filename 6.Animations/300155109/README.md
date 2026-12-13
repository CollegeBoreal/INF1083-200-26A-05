# INF1083 — Laboratoire 6 : Animations

**Étudiante :** Alexia Kabore
**Matricule :** 300155109
**Programme :** Technique de systèmes informatiques
**Cours :** INF1083 — Développement d'applications

---

## Objectif

Ce laboratoire présente deux façons d'animer une interface NativeScript :

1. une **animation déclarative** en CSS (`@keyframes`) appliquée à un bouton de la page d'accueil ;
2. une **animation impérative** en TypeScript (méthode `view.animate()`) déclenchée par un bouton de la page Browse.

Le projet créé est :

```text
b300155109
```

---

## Environnement

- NativeScript CLI 9.1.2
- Angular 22, TypeScript, SCSS
- Java JDK 17 (Eclipse Temurin 17.0.21)
- Android SDK Platform 36, Build-Tools 35.0.0
- Gradle 8.14.3
- Émulateur Android (google_apis x86_64)

---

## Étapes réalisées

### 1. Création du projet

```bash
ns create b300155109 --template @nativescript/template-drawer-navigation-ng --ci
cd b300155109
npm install
```

Le modèle à menu latéral (drawer) fournit les pages Home, Browse, Search, Featured et Settings.

### 2. Animation CSS sur la page Home

Fichier `src/app/home/home.component.scss` :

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

- `@keyframes` décrit les états de départ (rouge) et d'arrivée (vert).
- `animation-duration: 2s` donne la durée de la transition.
- `animation-fill-mode: forwards` conserve l'état final (vert) à la fin de l'animation.

Le composant doit charger ce fichier de style (`src/app/home/home.component.ts`) :

```ts
styleUrls: ['./home.component.scss'],
```

Fichier `src/app/home/home.component.html` : le bouton reçoit la classe `background`.

```xml
<GridLayout class="page__content">
  <Button text="{N}" class="background"></Button>
</GridLayout>
```

### 3. Animation impérative sur la page Browse

Fichier `src/app/browse/browse.component.html` :

```xml
<StackLayout class="page__content">
  <AbsoluteLayout #cible width="300" height="300" class="bg-primary m-15" borderRadius="20">
    <Image src="res://icon" width="200" height="200" left="50" top="50"></Image>
  </AbsoluteLayout>
  <Button text="Animate" (tap)="animate(cible)" class="btn btn-primary btn-active"></Button>
</StackLayout>
```

La référence `#cible` permet de passer la vue au code TypeScript.

Fichier `src/app/browse/browse.component.ts`, méthode `animate` :

```ts
import { Application, View } from '@nativescript/core'

animate(view: View) {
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
```

Chaque appel à `animate` retourne une Promise. Le `.then` enchaîne l'animation suivante une fois la précédente terminée : opacité, déplacement, agrandissement, rotation, puis retour à l'état initial. Le message `Animation finished` apparaît dans la console à la fin.

### 4. Vérification

```bash
npx tsc --noEmit -p tsconfig.json   # compilation sans erreur
ns run android --no-hmr             # lancement sur l'émulateur
```

---

## Captures d'écran

### Page Home : bouton animé (état final, vert)

![Bouton animé](images/01-bouton-anime-vert.png)

### Page Browse : animation en cours (rotation)

![Animation en cours](images/04-animation-en-cours.png)

### Menu latéral

![Menu drawer](images/02-menu-drawer.png)

### Page Browse : la cible et le bouton Animate

![Page Browse](images/03-page-browse-cible.png)

---

## Résultat et remarques

- Le projet compile et s'exécute sur l'émulateur Android.
- Sur la page Home, le bouton passe du rouge au vert en 2 secondes et garde la couleur verte.
- Sur la page Browse, le bouton Animate lance la séquence d'animations. La capture 04 montre la cible en rotation pendant la séquence. Le message `Animation finished` s'affiche dans les journaux à la fin.
- La transition rouge vers vert de la page Home n'est pas capturée en cours d'animation : la capture 01 montre l'état final (vert).
- Première version : la cible était une image `res://icon` qui ne se chargeait pas sur l'émulateur (`Missing Image with resourceID: res://icon`), et l'animation s'appliquait à une image vide. Correction : l'icône a été copiée dans `App_Resources/Android/src/main/res/drawable-*/icon.png`, et l'image est de nouveau la cible, comme dans l'énoncé.

---

## Conclusion

Ce laboratoire montre les deux approches d'animation dans NativeScript. Les animations **CSS** sont simples à écrire dans un fichier de style et se lancent automatiquement. Les animations **impératives** avec `view.animate()` permettent d'enchaîner des étapes et de réagir à des événements, grâce aux Promises.
