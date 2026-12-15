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

- <img width="960" height="1020" alt="Capture d’écran 2026-12-04 001710" src="https://github.com/user-attachments/assets/1d92bc38-4076-4bcb-a3e5-f40a9a780e7f" />
<img width="960" height="1020" alt="Capture d’écran 2026-12-04 001751" src="https://github.com/user-attachments/assets/7938256c-01a7-410d-ab93-ae90851f15fb" />
<img width="960" height="1020" alt="Capture d’écran 2026-12-04 001822" src="https://github.com/user-attachments/assets/fb0054d0-d71f-4ba1-a799-6cc0bfcc5983" />
<img width="688" height="1508" alt="imgAnim1" src="https://github.com/user-attachments/assets/da76d877-71a4-4e6c-8d1f-9319ea766d10" />
<img width="688" height="1538" alt="imgAnim2" src="https://github.com/user-attachments/assets/4c476196-0b71-4944-b585-d037b95102f7" />
