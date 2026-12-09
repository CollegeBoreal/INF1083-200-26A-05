# 🌍 World Explorer – Projet mobile

## Informations générales

- Étudiante : Hana Rekhila
- Matricule : 300155466
- Cours : INF1083 – Développement d'applications
- Session : Automne 2026

## 1. Présentation du projet

World Explorer est une application mobile éducative permettant de découvrir les pays du monde, leurs drapeaux, leurs capitales et leurs continents.

L'objectif est de faciliter la découverte des pays grâce à une interface simple et intuitive.

## 2. Technologies utilisées

- NativeScript
- Angular
- TypeScript
- HTML et CSS
- Visual Studio Code
- Android Emulator
- GitHub

## 3. Template utilisé

`@nativescript/template-drawer-navigation-ng`

Ce template permet de créer une application avec un menu de navigation latéral et plusieurs pages.

## 4. Plugins et bibliothèques utilisés

- `nativescript-ui-sidedrawer` : menu de navigation.
- `@nativescript/core` : fonctionnalités natives et requêtes HTTP.
- `@nativescript/angular` : intégration avec Angular.

## 5. Création du projet

```bash
ns create world-explorer --template @nativescript/template-drawer-navigation-ng
cd world-explorer
ns run android
```

## 6. Présentation des pages

### Page 1 – Accueil

La page d'accueil présente le nom de l'application, son objectif et un bouton pour accéder au menu.

![Accueil](images/accueil.png)

### Menu de navigation

Le menu latéral permet de naviguer entre les différentes pages de l'application.

![Menu](images/menu.png)

### Page 2 – Les pays du monde

Cette page est conçue pour afficher les pays, leurs drapeaux et leurs continents.

Le chargement des données reste à corriger.

### Page 3 – Détails des pays

Cette page est conçue pour présenter les informations géographiques des pays, notamment leurs capitales et leurs régions.

La validation de cette page reste à terminer.

## 7. Accès aux données externes

Le projet utilise une source de données externe au format JSON.

Source utilisée :

https://raw.githubusercontent.com/mledoze/countries/master/countries.json

Les données contiennent notamment :

- Le nom des pays.
- Les capitales.
- Les régions.
- Les codes des pays.

La connexion à cette source a été testée avec succès depuis Chrome sur l'émulateur Android.

![Test API](images/test-api-emulateur.png)

## 8. Tests réalisés

| Test | Résultat |
|---|---|
| Création du projet | Réussi |
| Compilation Android | Réussi |
| Installation sur l'émulateur | Réussi |
| Affichage de l'accueil | Réussi |
| Menu de navigation | Réussi |
| Connexion Internet | Réussi |
| Accès aux données JSON depuis Chrome | Réussi |
| Chargement des pays dans l'application | À corriger |
| Validation de la troisième page | À terminer |

## 9. Conclusion

Ce projet m'a permis de découvrir le développement d'une application mobile avec NativeScript et Angular.

J'ai appris à créer une interface mobile, à utiliser un menu de navigation, à travailler avec un émulateur Android et à accéder à des données externes au format JSON.

## 10. Références

- https://nativescript.org/
- https://angular.dev/
- https://market.nativescript.org/
- https://github.com/mledoze/countries

