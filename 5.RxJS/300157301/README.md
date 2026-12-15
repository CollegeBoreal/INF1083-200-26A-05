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

- 
- <img width="1920" height="1020" alt="01-country" src="https://github.com/user-attachments/assets/06296cbb-7453-43f3-aaf3-ea3db1aae0be" />
<img width="1920" height="1020" alt="02-apicall-service" src="https://github.com/user-attachments/assets/8669d253-730e-42b9-bf88-47778c9a5b82" />
<img width="1920" height="1020" alt="03-search-component" src="https://github.com/user-attachments/assets/50e7704a-a6a2-4c30-afe3-937f98118aa6" />
<img width="1920" height="1020" alt="04-search-template" src="https://github.com/user-attachments/assets/590b2110-2547-40c6-9a14-2f494db57a7f" />
<img width="1920" height="1020" alt="05-search-module" src="https://github.com/user-attachments/assets/e50b4ad2-7f3c-44aa-bfd2-3c192ef931f7" />
<img width="1920" height="1020" alt="06-app-module" src="https://github.com/user-attachments/assets/2229b2ed-9a26-452d-8aa2-3ee06cdaf9ab" />
<img width="704" height="1531" alt="img" src="https://github.com/user-attachments/assets/fb97ee45-a627-4246-b324-5e964d0ef4ec" />
