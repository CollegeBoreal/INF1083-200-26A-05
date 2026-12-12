# Laboratoire 5 – RxJS avec NativeScript Angular

## Informations générales

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083-200-26A-05
- **Session :** Automne 2026

## Objectif du laboratoire

L'objectif est de comprendre l'utilisation de RxJS et des Observables dans une application NativeScript Angular afin de rechercher un pays à partir de sa capitale.

## 1. Code source et instructions d'exécution

Le code source du projet est disponible dans le dossier [b300155466](./b300155466).

Depuis le répertoire 5.RxJS/300155466, exécuter les commandes suivantes :

```powershell
cd b300155466
npm install
ns.cmd run android
```

Un émulateur Android doit être démarré.

## 2. Création du projet

Le projet utilise le template NativeScript Angular avec navigation par onglets.

```powershell
ns.cmd create b300155466 --template @nativescript/template-tab-navigation-ng
```

![Création du projet](images/01-projet.png)

## 3. Structure du projet

L'application contient trois onglets :

- Home
- Browse
- Search

Les principaux fichiers du projet sont :

- package.json
- nativescript.config.ts
- src/app/app.component.html
- src/app/search/search.component.ts
- src/app/search/search.component.html
- src/app/search/search.module.ts

![Structure du projet](images/02-structure.png)

## 4. Récupération des données

J'utilise Http.getJSON() de NativeScript pour récupérer les informations des pays depuis la source suivante :

https://raw.githubusercontent.com/mledoze/countries/master/countries.json

## 5. Utilisation de RxJS

Le composant Search utilise les fonctions suivantes :

- defer() : création de l'Observable.
- map() : filtrage des pays selon la capitale.
- subscribe() : récupération des résultats.

La méthode searchCapital() permet de lancer la recherche.

## 6. Interface utilisateur

L'interface contient :

- Un champ TextField pour saisir une capitale.
- Un bouton Rechercher.
- Un message indiquant l'état de la recherche.
- Une zone d'affichage des pays.

La valeur saisie est récupérée directement depuis le champ TextField.

## 7. Compilation du projet

Pour compiler le projet Android :

```powershell
ns.cmd build android
```

La compilation du projet a été réalisée avec succès.

## 8. Exécution et tests

```powershell
ns.cmd run android
```

L'application a été installée et lancée sur l'émulateur Android.

Test effectué :

- Capitale saisie : Paris.
- Résultat attendu : France.
- Résultat observé : Recherche en cours.

La saisie et le bouton fonctionnent. La récupération des résultats depuis Android reste à valider.

## 9. Difficultés rencontrées

Pendant ce laboratoire, j'ai rencontré plusieurs difficultés :

- Connexion de l'émulateur Android.
- Configuration de la navigation.
- Récupération du texte saisi.
- Chargement des données distantes.

J'ai corrigé les problèmes de compilation et de démarrage de l'application.

## 10. Publication du code source

Le projet a été ajouté au dépôt GitHub avec les commandes suivantes :

```powershell
git add .
git commit -m "Ajout du code source du laboratoire 5 RxJS"
git push origin main
```

Le code source est disponible pour permettre la compilation et l'exécution du projet.

## 11. Technologies utilisées

- NativeScript
- Angular
- TypeScript
- RxJS
- HTTP
- Visual Studio Code
- Android Emulator
- Git et GitHub

## Conclusion

Ce laboratoire m'a permis de découvrir les Observables de RxJS, les requêtes HTTP, le filtrage des données et la création d'une interface mobile avec NativeScript Angular.

Le projet compile et démarre correctement. La récupération complète des résultats reste à valider.

## Références

- https://rxjs.dev/
- https://angular.dev/
- https://docs.nativescript.org/
- https://github.com/mledoze/countries
