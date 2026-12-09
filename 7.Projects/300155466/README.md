# 🌍 World Explorer – Projet mobile

## Informations générales

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083 – Développement d'applications
- **Session :** Automne 2026

## 1. Présentation du projet

World Explorer est une application mobile éducative qui permet de découvrir les différents pays du monde.

L'objectif est de consulter les noms des pays, leurs drapeaux, leurs capitales et leurs continents à travers une interface simple et intuitive.

## 2. Technologies utilisées

- NativeScript
- Angular
- TypeScript
- HTML
- CSS
- Visual Studio Code
- Android Emulator
- GitHub

## 3. Template utilisé

`@nativescript/template-drawer-navigation-ng`

Ce template permet de créer une application mobile avec plusieurs pages et un menu de navigation latéral.

## 4. Plugins et bibliothèques utilisés

| Plugin ou bibliothèque | Utilisation |
|---|---|
| nativescript-ui-sidedrawer | Menu latéral |
| @nativescript/core | Fonctionnalités natives et requêtes HTTP |
| @nativescript/angular | Intégration avec Angular |

## 5. Création du projet

```bash
ns create world-explorer --template @nativescript/template-drawer-navigation-ng
cd world-explorer
ns run android
```

## 6. Présentation des interfaces

### 6.1 Page d'accueil

La page d'accueil présente le nom de l'application World Explorer, son objectif et un bouton permettant d'accéder au menu de navigation.

![Page d'accueil](01-accueil.png)

### 6.2 Menu de navigation

Le menu latéral permet de naviguer entre les différentes pages de l'application.

Les principales options sont :

- Home : page d'accueil.
- Browse : liste des pays.
- Featured : détails des pays.
- Search : recherche.
- Settings : paramètres.

![Menu de navigation](menu.png)

### 6.3 Page des pays du monde

Cette page est conçue pour afficher la liste des pays, leurs drapeaux et leurs continents.

Le chargement des données reste à corriger.

### 6.4 Page des détails des pays

Cette page est conçue pour présenter les informations géographiques des pays, notamment leurs capitales et leurs régions.

La validation de cette page reste à terminer.

## 7. Accès aux données externes

L'application utilise une source de données externe au format JSON.

### Source utilisée

https://raw.githubusercontent.com/mledoze/countries/master/countries.json

Cette source contient plusieurs informations :

- Les noms des pays.
- Les capitales.
- Les régions.
- Les codes des pays.

Le test effectué depuis Chrome sur l'émulateur Android confirme que les données sont accessibles.

![Test API](test-api-emulateur.png)

## 8. Tests et validation

| Test effectué | Résultat |
|---|---|
| Création du projet | ✅ Réussi |
| Compilation Android | ✅ Réussie |
| Installation sur l'émulateur | ✅ Réussie |
| Affichage de la page d'accueil | ✅ Réussi |
| Menu de navigation | ✅ Fonctionnel |
| Connexion Internet | ✅ Réussie |
| Accès aux données JSON depuis Chrome | ✅ Réussi |
| Chargement des pays dans l'application | À corriger |
| Validation de la troisième page | À terminer |

## 9. Conclusion

Ce projet m'a permis de développer mes connaissances en programmation mobile avec NativeScript et Angular.

J'ai appris à créer une interface mobile, à configurer un menu de navigation, à utiliser un émulateur Android et à accéder à une source de données externe au format JSON.

## 10. Références

- https://nativescript.org/
- https://angular.dev/
- https://market.nativescript.org/
- https://github.com/mledoze/countries
