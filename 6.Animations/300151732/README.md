# 🎬 Animations avec NativeScript Angular

**Étudiant :** Nabil  
**Numéro étudiant :** 300151732  
**Cours :** INF1083-200-26A-05

---

# Introduction

Les animations permettent d'améliorer l'expérience utilisateur en rendant les applications plus interactives et dynamiques. NativeScript offre plusieurs méthodes pour animer les éléments d'une interface, notamment les animations déclaratives à l'aide de CSS et les animations impératives directement dans le code TypeScript.

Dans ce laboratoire, deux types d'animations ont été réalisés afin de comprendre leur fonctionnement et leur intégration dans une application NativeScript Angular.

---

# Objectifs

- Créer une application NativeScript Angular avec navigation par tiroir.
- Comprendre le fonctionnement des animations CSS.
- Utiliser les propriétés d'animation déclaratives.
- Réaliser des animations impératives à l'aide de TypeScript.
- Manipuler les propriétés de visibilité, déplacement, rotation et mise à l'échelle.
- Tester les animations sur un appareil Android virtuel.

---

# Table des matières

1. Création de la structure du projet
2. Création du projet NativeScript
3. Structure de l'application
4. Animation déclarative avec CSS
5. Résultat de l'animation CSS
6. Animation impérative avec TypeScript
7. Conclusion

---

## 1. Création de la structure du projet

La première étape consistait à créer le dossier de travail contenant le fichier README ainsi que le dossier destiné aux captures d'écran.

### Figure 1 – Structure du projet

<p align="center">
  <a href="images/01-structure-projet.png">
    <img src="images/01-structure-projet.png" width="650">
  </a>
</p>

*Création du dossier étudiant, du fichier README.md et du dossier images.*

---

## 2. Création du projet NativeScript

Le projet a été créé à partir du modèle NativeScript Angular utilisant la navigation par tiroir (*Drawer Navigation*).

Commande utilisée :

```powershell
ns create b300151732 --template @nativescript/template-drawer-navigation-ng
```

### Figure 2 – Création du projet

<p align="center">
  <a href="images/02-creation-projet.png">
    <img src="images/02-creation-projet.png" width="650">
  </a>
</p>

*Création réussie du projet NativeScript Angular.*

---

## 3. Structure de l'application

L'application générée contient plusieurs sections prêtes à être utilisées pour le développement.

### Figure 3 – Structure du dossier src/app

<p align="center">
  <a href="images/03-structure-app.png">
    <img src="images/03-structure-app.png" width="650">
  </a>
</p>

*Organisation des composants Home, Browse, Featured, Search et Settings.*

---

## 4. Animation déclarative avec CSS

Une animation déclarative a été créée dans le composant Home.

Le fichier `home.component.scss` contient une animation CSS utilisant :

```scss
@keyframes bgAnimation
```

Cette animation modifie progressivement la couleur de fond d'un bouton.

### Figure 4 – Configuration de l'animation CSS

<p align="center">
  <a href="images/04-home-animation-css.png">
    <img src="images/04-home-animation-css.png" width="700">
  </a>
</p>

*Définition de l'animation CSS à l'aide des règles `@keyframes`.*

---

## 5. Résultat de l'animation CSS

L'animation fait progressivement passer la couleur du bouton du rouge vers le vert.

### Figure 5 – État initial de l'animation

<p align="center">
  <a href="images/05-animation-css-vert.png">
    <img src="images/05-animation-css-vert.png" width="400">
  </a>
</p>

*Le bouton apparaît avec sa couleur initiale.*

### Figure 6 – État final de l'animation

<p align="center">
  <a href="images/05-animation-css-rouge.png">
    <img src="images/05-animation-css-rouge.png" width="400">
  </a>
</p>

*La couleur du bouton est modifiée automatiquement à la fin de l'animation.*

---

## 6. Animation impérative avec TypeScript

Une animation impérative a été ajoutée dans le composant Browse.

Contrairement aux animations CSS, cette approche permet de contrôler entièrement les transformations à l'aide du code TypeScript.

Les animations utilisées sont :

- Opacité (`opacity`)
- Déplacement (`translate`)
- Mise à l'échelle (`scale`)
- Rotation (`rotate`)

La méthode :

```typescript
animate(view)
```

déclenche successivement chacune des transformations.

### Figure 7 – Animation impérative

<p align="center">
  <a href="images/06-animation-imperative.png">
    <img src="images/06-animation-imperative.png" width="700">
  </a>
</p>

*L'image NativeScript peut être animée à l'aide du bouton Animate.*

---

# Conclusion

Cette activité a permis d'explorer deux approches différentes pour réaliser des animations avec NativeScript Angular.

Les animations déclaratives ont démontré la simplicité de l'utilisation du CSS pour créer des effets visuels automatiques, tandis que les animations impératives ont offert un contrôle beaucoup plus précis des transformations appliquées aux éléments de l'interface.

Ces techniques permettent de développer des applications plus interactives et d'améliorer significativement l'expérience utilisateur.

---

# Références

- https://docs.nativescript.org/ui/animation-css
- https://docs.nativescript.org/ui/animation-code
- https://docs.nativescript.org/angular/ui/ng-components/gestures
- https://github.com/m-abs/anime
- https://nativescripting.com/posts/using-angular-animations-in-nativescript