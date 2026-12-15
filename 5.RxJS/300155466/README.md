# Laboratoire 5 – RxJS avec NativeScript Angular

## Informations générales

- Étudiante : Hana Rekhila
- Matricule : 300155466
- Cours : INF1083-200-26A-05
- Session : Automne 2026

## Objectif

Comprendre les Observables et utiliser RxJS pour rechercher un pays à partir de sa capitale.

## 1. Code source

Le code source est disponible dans le dossier [b300155466](./b300155466).

## 2. Exécution du projet

Depuis le dossier du laboratoire, exécuter :

```powershell
cd b300155466
npm install
ns.cmd run android
```

## 3. Utilisation de RxJS

J'utilise les fonctions defer(), map() et subscribe() pour récupérer et filtrer les données selon la capitale saisie.

<img src="images/02-search.png" width="600">

## 4. Interface utilisateur

L'interface contient un champ TextField, un bouton Rechercher et une zone d'affichage des résultats.

<img src="images/03-interface%20%281%29.png" width="600">

## 5. Vérification des données

J'ai testé la source des données avec PowerShell.

- Capitale recherchée : Paris.
- Pays obtenu : France.

<img src="images/04-verification.png" width="600">

## 6. Exécution sur Android

J'ai compilé et lancé mon application sur l'émulateur Android.

- Capitale saisie : Paris.
- Résultat attendu : France.
- Résultat observé : Recherche en cours.

<img src="images/10-execution.png" width="300">

## 7. Technologies utilisées

- NativeScript
- Angular
- TypeScript
- RxJS
- Visual Studio Code
- Android Emulator
- GitHub

## Conclusion

Ce laboratoire m'a permis de comprendre les Observables et le filtrage des données avec RxJS.

L'application compile et démarre sur Android. La vérification des données avec PowerShell retourne France pour Paris. La recherche dans l'application reste à valider.

## Références

- https://rxjs.dev/
- https://angular.dev/
- https://docs.nativescript.org/
- https://github.com/mledoze/countries
