# Projet — Animations avec NativeScript et Angular

**Étudiant :** Bourhane Kessouri  
**Matricule :** 300150411  
**Cours :** INF1083 – Développement d'applications  
**Projet :** Animations déclaratives et impératives

## 1. Objectif du projet

L'objectif de ce projet est de découvrir et de mettre en pratique les animations dans une application mobile développée avec NativeScript et Angular.

Le travail permet de comprendre deux méthodes d'animation :

- L'animation déclarative, définie directement dans les fichiers de style.
- L'animation impérative, déclenchée à partir du code TypeScript.

## 2. Création du projet NativeScript

J'ai commencé par préparer mon environnement de développement et créer un nouveau projet NativeScript avec le modèle Drawer Navigation.

Le projet a été nommé :

`b300150411`

J'ai utilisé la commande suivante dans PowerShell :

```powershell
ns create b300150411 --template @nativescript/template-drawer-navigation-ng
```

Cette commande permet de créer une application mobile avec Angular et une navigation de type menu latéral.

## 3. Préparation de l'environnement Android

Pour pouvoir exécuter l'application, j'ai vérifié les outils nécessaires :

- Android Studio
- Android SDK
- Android Emulator
- Java Development Kit (JDK)
- NativeScript CLI

J'ai également vérifié la configuration de la variable Android SDK :

```powershell
$env:ANDROID_HOME
```

Le chemin obtenu est :

`C:\Users\owner\AppData\Local\Android\Sdk`

J'ai créé et configuré un appareil virtuel Android nommé `Pixel_6_API_36`.

## 4. Animation déclarative

La première partie du projet consiste à créer une animation déclarative.

Cette animation utilise CSS/SCSS pour modifier progressivement la couleur d'arrière-plan d'un bouton.

Le fichier `home.component.scss` contient la définition de l'animation :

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

Le bouton est placé dans le fichier `home.component.html` :

```html
<Button text="{N}" class="background"></Button>
```

L'animation commence avec un arrière-plan rouge et se termine avec un arrière-plan vert après deux secondes.

## 5. Animation impérative

La deuxième partie consiste à réaliser une animation impérative dans la page Browse.

Cette animation est déclenchée par l'utilisateur lorsqu'il appuie sur le bouton Animate.

Le principe est d'utiliser TypeScript et la méthode `animate()` de NativeScript.

Les différentes transformations prévues sont :

1. Faire disparaître progressivement l'image.
2. Faire réapparaître l'image.
3. Déplacer l'image.
4. Remettre l'image à sa position initiale.
5. Agrandir l'image.
6. Réduire l'image à sa taille normale.
7. Effectuer une rotation de 180 degrés.
8. Remettre l'image dans sa position initiale.

Le code utilise une durée de 300 millisecondes pour chaque animation.

Cette partie permet de comprendre comment contrôler les animations directement avec le code TypeScript.

## 6. Difficultés rencontrées

Pendant la préparation de l'environnement, j'ai rencontré un problème lors du démarrage de l'émulateur Android.

L'émulateur affichait le message suivant :

`Android Emulator hypervisor driver is not installed on this machine`

J'ai vérifié la configuration du SDK Android et essayé d'installer le pilote d'accélération depuis Android Studio.

Le téléchargement du pilote a été effectué, mais l'installation n'a pas été finalisée correctement.

Cette difficulté m'a empêché de vérifier le lancement de l'application sur l'appareil virtuel.

## 7. Conclusion

Ce projet m'a permis de découvrir la structure d'une application NativeScript avec Angular et de comprendre la différence entre les animations déclaratives et impératives.

J'ai également appris à préparer un environnement Android, à utiliser PowerShell et à configurer un appareil virtuel.

Malgré la difficulté rencontrée avec le pilote de l'émulateur, les différentes étapes de préparation m'ont permis de mieux comprendre le fonctionnement du développement d'applications mobiles avec NativeScript et Angular.
