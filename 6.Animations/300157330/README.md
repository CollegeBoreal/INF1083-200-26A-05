# 🌌 Aurore boréale

- **Cours** · INF1083 — Développement d’applications
- **Numéro étudiant** · 300157330
- **Projet** · `b300157330`

## Présentation

Aurore boréale est une application Android développée avec NativeScript et Angular. Elle présente deux façons d’animer une interface et utilise un menu latéral pour naviguer entre les écrans.

## ✨ Animation CSS — Accueil

À l’ouverture de la page **Aurore boréale**, le bouton passe de l’indigo au vert sarcelle en deux secondes. L’animation est définie dans `home.component.scss` avec `@keyframes` et conserve sa couleur finale.

![Écran Aurore boréale avec le bouton vert sarcelle](images/aurore-css.png)

## 🪐 Animation TypeScript — Browse

Dans le menu latéral, sélectionne **Browse** pour ouvrir **Orbite boréale**. Le bouton **Lancer l’animation** déclenche une séquence avec `View.animate()`. Le logo s’estompe, réapparaît, se déplace, grandit et tourne avant de retrouver son état initial.

![Écran Orbite boréale avec le logo et le bouton de lancement](images/orbite-typescript.png)

## Lancer l’application sur Android

Avec le SDK Android configuré et l’émulateur démarré, ouvre PowerShell dans le dossier `b300157330`, puis lance :

```powershell
npm.cmd install
ns.cmd run android
```