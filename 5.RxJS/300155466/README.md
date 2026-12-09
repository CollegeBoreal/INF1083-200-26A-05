# Laboratoire 5 – RxJS avec NativeScript Angular

## Informations générales

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083-200-26A-05
- **Session :** Automne 2026

## Introduction

L'objectif de ce laboratoire est de découvrir l'utilisation de RxJS dans une application NativeScript Angular.

L'application permet de rechercher un pays à partir du nom de sa capitale en utilisant une API REST et les Observables de RxJS.

Les captures présentées sont des illustrations de référence. La réalisation et les tests personnels restent à valider.

## 1. Création du projet

Pour créer le projet NativeScript Angular, on utilise la commande suivante :

```bash
ns create b300155466 --template @nativescript/template-tab-navigation-ng
cd b300155466
```

Le template utilisé permet de créer une application mobile avec plusieurs onglets.

![Création du projet](images/01-projet.png)

## 2. Structure du projet

L'application contient trois onglets principaux :

- Home : page d'accueil.
- Browse : page de consultation.
- Search : page de recherche.

Chaque composant possède ses propres fichiers pour gérer son interface et son fonctionnement.

![Structure du projet](images/02-structure.png)

## 3. Création du dossier Shared

Le dossier shared contient les éléments communs utilisés dans l'application :

- Le modèle Country pour représenter les informations des pays.
- Le service APICall pour récupérer les données depuis l'API REST.

Cette organisation permet de séparer la récupération des données de l'interface utilisateur.

![Dossier Shared](images/03-shared.png)

## 4. Configuration de HttpClient

Le module NativeScriptHttpClientModule permet d'effectuer des requêtes HTTP vers une API externe.

Les données retournées peuvent ensuite être utilisées dans les composants Angular.

![Configuration HTTP](images/04-httpclient.png)

## 5. Modification du composant Search

Le composant Search permet de rechercher un pays à partir de sa capitale.

La méthode searchCapital() utilise le service APICall pour envoyer une requête à l'API.

La méthode subscribe() permet de récupérer les données retournées par l'Observable.

![Composant Search](images/05-search.png)

## 6. Création de l'interface utilisateur

L'interface de recherche contient :

- Un champ de saisie pour entrer une capitale.
- Un bouton Search pour lancer la recherche.
- Une liste permettant d'afficher les résultats.

L'objectif est de proposer une interface simple et facile à utiliser.

![Interface Search](images/06-template.png)

## 7. Activation des formulaires Angular

Le module NativeScriptFormsModule permet d'utiliser les formulaires Angular dans l'application.

La directive ngModel permet de récupérer la valeur saisie par l'utilisateur et de la transmettre au composant Search.

![Configuration des formulaires](images/07-forms.png)

## 8. Test de l'application

Pour lancer l'application sur Android, on utilise la commande :

```bash
ns run android
```

### Exemple de recherche attendu

- Capitale saisie : Ottawa
- Pays correspondant : Canada

![Exemple de recherche](images/08-resultat.png)

## 9. Vérification des résultats dans la console

La console permet de consulter les données retournées par l'API et de vérifier les résultats de la recherche.

Elle permet également d'identifier les erreurs éventuelles lors de l'exécution de l'application.

![Exemple de résultat dans la console](images/09-console.png)

## 10. Technologies utilisées

- NativeScript
- Angular
- TypeScript
- RxJS
- API REST
- HttpClient
- Visual Studio Code
- Android Emulator
- GitHub

## 11. Notions abordées

| Notion | Description |
|---|---|
| RxJS | Gestion des opérations asynchrones |
| Observable | Récupération de données asynchrones |
| subscribe() | Abonnement à un Observable |
| HttpClient | Envoi de requêtes HTTP |
| API REST | Accès aux données externes |
| ngModel | Liaison entre la saisie et le composant |
| Service Angular | Gestion et partage des données |

## Conclusion

Ce laboratoire permet de comprendre le fonctionnement de RxJS et des Observables dans une application NativeScript Angular.

Il permet également de découvrir l'utilisation des services Angular, des requêtes HTTP, des formulaires et de l'affichage dynamique des données provenant d'une API REST.

## Références

- https://rxjs.dev/
- https://angular.dev/
- https://rapidapi.com/
- https://docs.nativescript.org/
