# Laboratoire 6 – Animations

**Cours :** INF1083 – Angular et NativeScript  
**Étudiant :** 300157301  
**Projet :** b300157301

## Description

Ce laboratoire consiste à découvrir les animations avec Angular et NativeScript. Il permet de réaliser des animations déclaratives avec CSS ainsi que des animations impératives à l'aide du code TypeScript.

## Objectifs

- Créer une application NativeScript avec Angular.
- Utiliser les animations CSS.
- Créer une animation déclarative avec `@keyframes`.
- Utiliser la méthode `animate()` de NativeScript.
- Animer une image avec différentes propriétés visuelles.

## Réalisation

### 1. Animation déclarative

Dans la page Home, un bouton affichant `{N}` a été ajouté. Une animation CSS a été créée dans le fichier `home.component.scss`.

L'animation utilise `@keyframes` pour faire passer la couleur d'arrière-plan du rouge au vert en deux secondes.

### 2. Animation impérative

Dans la page Browse, une image et un bouton « Animate » ont été ajoutés.

Une méthode `animate()` a été programmée dans le fichier `browse.component.ts`. Elle permet d'animer l'image en modifiant progressivement son opacité, sa position, sa taille et sa rotation.

## Technologies utilisées

- Angular
- NativeScript
- TypeScript
- SCSS / CSS
- Android

## Compilation

Le projet a été compilé avec succès pour Android à l'aide de la commande :

`ns.cmd build android`

Le fichier APK généré se trouve dans le dossier `platforms/android/app/build/outputs/apk/debug/`.

**Remarque :** L'émulateur Android n'a pas pu démarrer. Les animations n'ont donc pas été testées sur l'émulateur.

## Structure du projet

- `300157301/` : dossier personnel de l'étudiant.
- `b300157301/` : projet NativeScript Angular.
- `images/` : captures d'écran du laboratoire.
- `README.md` : documentation du laboratoire.