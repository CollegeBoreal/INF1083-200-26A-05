# Laboratoire : Introduction à Angular – Participation

**Cours :** INF1083
Abdenour Mehani
**Numéro d'étudiant :** 300157301  
**Projet :** B300157301

## 1. Présentation

Ce laboratoire m'a permis de découvrir Angular et de comprendre les bases du développement d'une application web avec ce framework. J'ai appris à créer un projet, à utiliser les composants, à afficher des données et à récupérer des informations depuis une API REST.

## 2. Installation des outils

Pour réaliser ce laboratoire, j'ai utilisé les outils suivants :

- Node.js : v26.13.1
- npm : v11.20.0
- Angular CLI : v22.3.0
- Visual Studio Code

J'ai installé Angular CLI, puis créé mon projet avec la commande :

`ng new B300157301`

J'ai ensuite démarré l'application avec :

`ng serve`

L'application est accessible à l'adresse http://localhost:4200/.

## 3. Création du composant Accueil

J'ai créé un composant nommé `Accueil` avec la commande :

`ng generate component accueil`

Ce composant contient le titre « Bienvenue INF1083 », un message de bienvenue et un bouton.

## 4. Liaison de données et événements

J'ai utilisé l'interpolation Angular pour afficher des variables dans la page.

J'ai également ajouté un bouton avec l'événement `(click)`. Lorsqu'on clique dessus, un message « Bonjour ! » apparaît.

## 5. Directives et affichage des listes

J'ai utilisé les nouvelles syntaxes de contrôle Angular `@if` et `@for`.

La condition permet d'afficher le message « Utilisateur connecté ». La boucle affiche les noms suivants :

- Alice
- Bob
- Charlie

## 6. Consommation d'une API REST

J'ai utilisé `HttpClient` pour envoyer une requête GET à l'adresse :

https://jsonplaceholder.typicode.com/users

L'application récupère les 10 utilisateurs et affiche leur nom, leur adresse courriel et leur ville.

## 7. Configuration de la navigation

J'ai configuré le routage Angular avec une route d'accueil qui affiche le composant `Accueil`.

J'ai utilisé `RouterOutlet` pour afficher le composant correspondant à la route.

## 8. Pourquoi utiliser Angular ?

Angular est un framework qui facilite la création d'applications web. Il permet de séparer le code en composants réutilisables et utilise TypeScript. Il propose également des outils intégrés pour la navigation, les formulaires et les requêtes HTTP.

Il est utilisé notamment pour les applications d'entreprise, les tableaux de bord, les portails et les applications de gestion.

## 9. Captures d'écran

Une capture d'écran de l'application réalisée pendant le laboratoire est disponible dans le dossier `images` du projet.

## 10. Conclusion

Ce laboratoire m'a permis de comprendre les principales fonctionnalités d'Angular. J'ai pu créer une application fonctionnelle, utiliser les composants, gérer les événements, afficher des listes et récupérer des données depuis une API REST.
<img width="1920" height="1020" alt="accueil" src="https://github.com/user-attachments/assets/656548f7-628d-4366-852d-af41ec965235" />

