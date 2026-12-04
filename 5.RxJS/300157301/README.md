# Laboratoire 5 – RxJS

**Cours :** INF1083 – Angular et NativeScript  
**Étudiant :** 300157301  
**Projet :** B300157301

## Description

Ce laboratoire consiste à utiliser RxJS avec Angular et NativeScript pour effectuer des recherches de pays à partir du nom de leur capitale.

L'application permet à l'utilisateur de saisir le nom d'une capitale et d'obtenir les informations du pays correspondant. Pour réaliser cette recherche, un service HTTP communique avec une API et retourne les données sous forme d'observable.

## Objectifs

- Découvrir le fonctionnement des observables avec RxJS.
- Utiliser HttpClient pour effectuer des requêtes HTTP.
- Créer un modèle de données Country.
- Créer un service ApicallService pour communiquer avec une API.
- Utiliser les formulaires Angular avec ngModel.
- Afficher les résultats dans une liste NativeScript.
- Gérer les erreurs lors des recherches.

## Réalisation

L'application contient une page de recherche permettant de saisir le nom d'une capitale dans un champ de texte.

Un bouton « Rechercher » permet de lancer la recherche. Le service ApicallService utilise l'API suivante :

`https://countries.nexperts.nl/capital/`

Les données reçues sont transformées en objets Country contenant les informations du pays, notamment son identifiant, son nom et sa capitale.

Les résultats sont ensuite affichés dans un ListView.

Le projet utilise les opérateurs RxJS map pour transformer les données reçues et catchError pour gérer les erreurs.

## Technologies utilisées

- Angular
- NativeScript
- TypeScript
- RxJS
- HttpClient
- Observable
- Template Driven Forms (ngModel)

## Test de l'application

Une recherche a été effectuée avec le nom de la capitale **Paris**.

Le résultat obtenu affiche correctement le pays **France**.

La capture `img.png` présente ce résultat dans l'application.

## Compilation

Le projet a été compilé avec succès pour Android à l'aide de la commande :

`ns.cmd build android`

Le fichier APK a été généré dans le dossier de compilation Android.

## Structure du projet

- `B300157301/` : fichiers de l'application NativeScript.
- `src/app/shared/` : modèle Country et service ApicallService.
- `src/app/search/` : composant de recherche et son interface.
- `images/` : captures d'écran du code et du fonctionnement de l'application.

## Captures d'écran

Les captures d'écran suivantes sont disponibles dans le dossier `images/` :

- `01-country.png` : modèle Country.
- `02-apicall-service.png` : service ApicallService.
- `03-search-component.png` : composant de recherche.
- `04-search-template.png` : interface de recherche.
- `05-search-module.png` : configuration du module Search.
- `06-app-module.png` : configuration du module principal.
- `img.png` : résultat de la recherche de la capitale Paris, affichant le pays France.