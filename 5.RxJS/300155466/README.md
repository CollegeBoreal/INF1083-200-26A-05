# Laboratoire 5 – RxJS avec NativeScript Angular

## Informations générales

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083-200-26A-05
- **Session :** Automne 2026

## Objectif

Comprendre les Observables et l'utilisation de RxJS dans une application permettant de rechercher un pays à partir de sa capitale.

## 1. Code source

Le code source est disponible dans le dossier [b300155466](./b300155466).

## 2. Exécution du projet

Depuis le dossier du laboratoire :

```powershell
cd b300155466
npm install
ns.cmd run android
```

## 3. Utilisation de RxJS

J'utilise les fonctions `defer()`, `map()` et `subscribe()` pour récupérer et filtrer les données des pays selon leur capitale.

<img src="images/02-search.png" width="650">

## 4. Interface utilisateur

L'interface contient un champ de saisie, un bouton Rechercher et une zone d'affichage des résultats.

<img src="images/03-interface%20%281%29.png" width="650">

## 5. Vérification des données

J'ai vérifié la source des données avec PowerShell en recherchant la capitale Paris.

Le résultat obtenu est France.

<img src="images/04-verification.png" width="600">

## 6. Exécution sur Android

J'ai compilé et lancé mon application sur l'émulateur Android.

- Capitale saisie : Paris.
- Résultat attendu : France.
- Rés
