# 🌍 World Explorer — RxJS

**Étudiant :** Tarek Akli  
**Matricule :** 300155086  
**Cours :** INF1083  
**Laboratoire :** 5 - RxJS  
**Établissement :** Collège Boréal

## 📌 Présentation

World Explorer est une application mobile développée avec
NativeScript et Angular. Elle permet de découvrir les pays
du monde, leurs capitales et leurs drapeaux grâce à une API REST.

L'objectif de ce laboratoire est de comprendre comment
récupérer et afficher des données asynchrones avec RxJS.

## 🚀 Fonctionnalités

- **Home :** présentation de l'application.
- **Browse :** exploration interactive des pays par continent.
- **Search :** recherche d'un pays à partir de sa capitale.
- Affichage dynamique des pays, capitales et drapeaux.
- Gestion des erreurs et des messages de chargement.
- Interface personnalisée avec un thème noir et violet.

## ⚙️ Fonctionnement

L'application utilise le service ApicallService pour communiquer
avec l'API Countries (https://countries.nexperts.nl/).

Lorsqu'un utilisateur recherche une capitale ou sélectionne
un continent, une requête HTTP est envoyée à l'API.

RxJS permet ensuite de traiter les données reçues :

- `Observable` : représente le flux de données.
- `map()` : transforme les données reçues.
- `subscribe()` : récupère les résultats.
- `catchError()` : gère les erreurs de communication.
- `from()` : convertit une Promise en Observable.

Les résultats sont affichés dans une ListView.
ChangeDetectorRef permet également d'actualiser l'interface
après la réception des données des continents.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| NativeScript | Développement mobile |
| Angular | Composants et navigation |
| TypeScript | Programmation |
| RxJS | Gestion des données asynchrones |
| HTTP / API REST | Récupération des données |
| HTML / CSS / SCSS | Interface graphique |

## 📂 Structure du projet

- `home/` : page d'accueil.
- `browse/` : exploration des continents.
- `search/` : recherche par capitale.
- `shared/country.ts` : modèle de données.
- `shared/apicall.service.ts` : communication avec l'API.

## 📱 Captures d'écran

| Accueil | Continents | Afrique |
|---|---|---|
| ![Home](images/01-Home.jpg) | ![Browse](images/02-Browse.png) | ![Africa](images/03-africa.png) |

| Algérie | Canada | France |
|---|---|---|
| ![Algeria](images/05-algiers.png) | ![Lativia](images/06-Riga.png) | ![Lithunia](images/07-Vilnius.png) |

## 💻 Installation et exécution

```bash
cd b300155086
npm install
ns run android
```

## 🎯 Conclusion

Ce laboratoire m'a permis de mieux comprendre les Observables,
les requêtes HTTP et l'utilisation de RxJS dans Angular.
J'ai également amélioré mes compétences en développement
mobile, en gestion des erreurs et en conception d'interfaces.

---

**Développé par Tarek Akli — Collège Boréal © 2026**