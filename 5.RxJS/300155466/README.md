# Laboratoire RxJS – INF1083

**Étudiante :** Hana Rekhila  
**Numéro étudiant :** 300155466  
**Cours :** INF1083-200-26A-05

## Introduction

L'objectif de ce laboratoire est de créer une application NativeScript Angular permettant de rechercher un pays à partir de sa capitale grâce à RxJS et une API REST.

Les images ci-dessous sont des illustrations de référence. La réalisation et les tests personnels restent à valider.

## 1. Création du projet

Commande de création du projet NativeScript :

`ns create b300155466 --template @nativescript/template-tab-navigation-ng`

![Création du projet](images/01-projet.png)

## 2. Structure du projet

L'application contient trois onglets : Home, Browse et Search.

![Structure du projet](images/02-structure.png)

## 3. Création du dossier Shared

Le dossier shared contient le modèle Country et le service APICall pour récupérer les données de l'API.

![Dossier Shared](images/03-shared.png)

## 4. Configuration de HttpClient

Le module NativeScriptHttpClientModule permet d'effectuer des requêtes HTTP.

![Configuration HTTP](images/04-httpclient.png)

## 5. Modification du composant Search

La méthode searchCapital() utilise subscribe() pour récupérer les données retournées par l'Observable.

![Composant Search](images/05-search.png)

## 6. Création de l'interface

L'interface contient un champ de saisie, un bouton Search et une liste pour afficher les résultats.

![Interface Search](images/06-template.png)

## 7. Activation des formulaires Angular

Le module NativeScriptFormsModule permet d'utiliser ngModel pour récupérer la capitale saisie.

![Configuration des formulaires](images/07-forms.png)

## 8. Test de l'application

Exemple de résultat attendu :

- Capitale : Ottawa
- Pays : Canada

![Exemple de recherche](images/08-resultat.png)

## 9. Vérification des résultats

La console permet de vérifier les données retournées par l'API.

![Exemple de résultat dans la console](images/09-console.png)

## Conclusion

Ce laboratoire permet de comprendre les Observables, les services Angular, les requêtes HTTP et l'affichage dynamique des données avec RxJS.

## Références

- https://rxjs-dev.firebaseapp.com/guide/overview
- https://angular.io/guide/forms-overview
- https://rapidapi.com/
- https://docs.nativescript.org/angular/ng-framework-modules/http
