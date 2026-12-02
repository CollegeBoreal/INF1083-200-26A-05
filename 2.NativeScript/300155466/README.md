# Laboratoire NativeScript — INF1083

Ce projet a été réalisé par l'étudiante **300155466** dans le cadre du cours INF1083 – Développement d'applications, session Automne 2026.

L'objectif était de configurer un environnement de développement avec NativeScript, de créer une application avec Angular et de la lancer sur un émulateur Android.

## Configuration de l'environnement

J'ai commencé par vérifier les outils nécessaires :

- Node.js : version 26.13.1
- npm : version 11.20.0
- NativeScript : version 9.1.2
- Android SDK
- Émulateur Android

J'ai configuré la variable d'environnement `ANDROID_HOME` pour permettre à NativeScript de détecter le SDK Android.

J'ai ensuite utilisé la commande `ns.cmd doctor android` pour vérifier la configuration. Le résultat affichait « No issues were detected ».

## Création du projet

J'ai créé mon projet avec la commande :

```powershell
ns.cmd create B300155466
```

J'ai choisi Angular comme framework et Hello World comme modèle de départ.

## Réalisation de l'application

Après la création du projet, j'ai utilisé les commandes suivantes :

```powershell
cd B300155466
ns.cmd run android
```

L'application a été compilée et lancée avec succès sur un émulateur Android.

Elle affiche une liste de scientifiques connus dans le domaine de l'informatique. En sélectionnant une personne, il est possible de consulter sa fiche détaillée avec son nom, sa nationalité et ses réalisations.

## Captures d'écran de l'application

### 1. Liste des scientifiques

Cette page affiche la liste des scientifiques disponibles dans l'application.

[![Liste des scientifiques](images/1.png)](images/1.png)

[Cliquer ici pour voir la capture 1](images/1.png)

### 2. Fiche détaillée de Niklaus Wirth

Cette page présente les informations détaillées du scientifique sélectionné.

[![Fiche détaillée](images/2.png)](images/2.png)

[Cliquer ici pour voir la capture 2](images/2.png)

## Problèmes rencontrés et solutions

- PowerShell bloquait certaines commandes npm : j'ai utilisé `npm.cmd`.
- Le SDK Android n'était pas détecté : j'ai configuré `ANDROID_HOME`.
- J'ai utilisé ADB pour enregistrer une capture d'écran de l'application.

## Conclusion

Ce laboratoire m'a permis de découvrir NativeScript et Angular, de configurer mon environnement de développement et de créer ma première application mobile.

J'ai également appris à utiliser PowerShell, à configurer Android SDK et à exécuter une application sur un émulateur Android.
