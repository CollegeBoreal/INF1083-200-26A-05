# Laboratoire 5 – RxJS avec NativeScript Angular

## Informations générales

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083-200-26A-05
- **Session :** Automne 2026

## Objectif

Comprendre l'utilisation de RxJS et des Observables dans une application NativeScript Angular permettant de rechercher un pays à partir de sa capitale.

## 1. Code source et exécution

Le code source du projet est disponible dans le dossier [b300155466](./b300155466).

Depuis le dossier 5.RxJS/300155466, exécuter :

```powershell
cd b300155466
npm install
ns.cmd run android
```

## 2. Création du projet

Création du projet NativeScript Angular avec le template de navigation par onglets.

```powershell
ns.cmd create b300155466 --template @nativescript/template-tab-navigation-ng
```

<img src="images/01-projet.png" width="600">

## 3. Structure du projet

L'application contient trois onglets :

- Home
- Browse
- Search

<img src="images/02-structure.png" width="500">

## 4. Organisation des données

Le modèle Country et le service APICall représentent l'organisation étudiée dans le laboratoire.

Capture de référence :

<img src="images/03-shared.png" width="600">

## 5. Requêtes HTTP

Le laboratoire présente l'utilisation de HttpClient pour récupérer des données distantes.

Dans la version actuelle du projet, j'utilise Http.getJSON() de NativeScript.

Source des données :

https://raw.githubusercontent.com/mledoze/countries/master/countries.json

Capture de référence :

<img src="images/04-httpclient.png" width="600">

## 6. Utilisation de RxJS

Le composant Search utilise les fonctions suivantes :

- defer() : création de l'Observable.
- map() : filtrage des pays selon leur capitale.
- subscribe() : récupération des résultats.

Capture de référence :

<img src="images/05-search.png" width="600">

## 7. Interface utilisateur

L'interface contient :

- Un champ de saisie TextField.
- Un bouton Rechercher.
- Une zone d'affichage des résultats.

Capture de référence :

<img src="images/06-template.png" width="500">

## 8. Récupération de la saisie

Le laboratoire présente les formulaires Angular et la directive ngModel.

Dans mon code actuel, la valeur est récupérée directement depuis le champ TextField.

Capture de référence :

<img src="images/07-forms.png" width="600">

## 9. Résultat attendu

Exemple de recherche :

- Capitale : Ottawa
- Pays attendu : Canada

Illustration de référence :

<img src="images/08-resultat.png" width="300">

## 10. Vérification dans la console

La console permet de vérifier les données et de détecter les erreurs éventuelles.

Illustration de référence :

<img src="images/09-console.png" width="600">

## 11. Exécution réelle de mon application

J'ai compilé et lancé mon application sur l'émulateur Android.

```powershell
ns.cmd run android
```

Test effectué :

- Capitale saisie : Paris.
- Résultat attendu : France.
- Résultat observé : Recherche en cours.

La compilation et le lancement de l'application ont réussi. La récupération des résultats reste à valider.

Capture personnelle de mon application :

<img src="images/10-execution.png" width="300">

## 12. Publication sur GitHub

Le code source a été ajouté au dépôt GitHub.

```powershell
git add .
git commit -m "Ajout du code source du laboratoire 5 RxJS"
git push origin main
```

## Technologies utilisées

- NativeScript
- Angular
- TypeScript
- RxJS
- HTTP
- Visual Studio Code
- Android Emulator
- GitHub

## Conclusion

Ce laboratoire m'a permis de comprendre les Observables, les requêtes HTTP et le filtrage des données avec RxJS.

Le code source est disponible sur GitHub. L'application compile et démarre correctement sur Android. La récupération des résultats de recherche reste à valider.

## Références

- https://rxjs.dev/
- https://angular.dev/
- https://docs.nativescript.org/
- https://github.com/mledoze/countries
