# Laboratoire 6 – Animations NativeScript Angular

**Étudiante :** Hana Rekhila  
**Matricule :** 300155466  
**GitHub :** rekhilahana34-tech  
**Cours :** INF1083 – Développement d'applications  
**Session :** Automne 2026

## 1. Objectif

L'objectif de ce laboratoire est de découvrir les animations
dans une application mobile NativeScript Angular.

## 2. Création du projet

J'ai créé un projet NativeScript Angular avec le modèle
Drawer Navigation.

```bash
ns.cmd create animations300155466 --template @nativescript/template-drawer-navigation-ng
cd animations300155466
```

### Capture 1 – Création du projet

![Création du projet](images/01-animations-projet.png)

## 3. Animation déclarative avec CSS

J'ai modifié la page Home pour ajouter un bouton animé
avec mon nom et mon numéro étudiant.

Le bouton utilise une animation CSS qui change
progressivement sa couleur du bleu au violet.

### Code CSS

```css
.bouton-animation {
    background-color: #2563EB;
    color: white;
    border-radius: 12;
    height: 55;
    animation-name: changementCouleur;
    animation-duration: 4s;
    animation-iteration-count: infinite;
}

@keyframes changementCouleur {
    0% {
        background-color: #2563EB;
    }
    50% {
        background-color: #9333EA;
    }
    100% {
        background-color: #2563EB;
    }
}
```

### Capture 2 – Configuration de l'animation CSS

![Code CSS](images/02-animation-css.png)

## 4. Exécution de l'application

J'ai compilé et installé l'application sur
l'émulateur Android avec la commande suivante :

```bash
ns.cmd run android
```

Après avoir résolu un problème de démarrage
de l'émulateur, j'ai réussi à ouvrir l'application.

## 5. Résultats

Le bouton Animation CSS change automatiquement
de couleur selon les étapes définies dans
les keyframes.

### Capture 3 – Animation CSS

![Animation CSS](images/animation-css-1.png)

### Capture 4 – Deuxième état de l'animation

![Animation CSS](images/animation-css-1%20%281%29.png)

## 6. Technologies utilisées

- NativeScript
- Angular
- HTML
- SCSS
- Android Emulator
- Visual Studio Code
- GitHub

## 7. Conclusion

Ce laboratoire m'a permis de comprendre le
fonctionnement des animations CSS dans NativeScript.

J'ai appris à utiliser les keyframes, à définir
la durée d'une animation et à répéter automatiquement
une animation sur un bouton.
