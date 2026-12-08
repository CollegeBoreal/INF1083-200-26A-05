# EasyTasks — organisateur de tâches étudiant

**Étudiant :** Bourhane Kessouri  
**Numéro étudiant :** 300150411  
**Cours :** INF1083 — Développement d’applications

## Résumé

EasyTasks est une application mobile NativeScript et Angular qui aide un étudiant à organiser ses devoirs. Le menu inférieur donne accès à trois pages : Accueil, Mes tâches et Exemples.

## Fonctions prévues

- Ajouter une tâche, la terminer, la réactiver ou la supprimer.
- Conserver les tâches sur l’appareil avec `ApplicationSettings` de NativeScript.
- Afficher le nombre de tâches à faire et terminées sur l’accueil.
- Charger dix exemples depuis JSONPlaceholder, réessayer automatiquement deux fois en cas de problème réseau et proposer un bouton de nouvel essai.
- Ajouter un exemple à Mes tâches; les tâches ajoutées sont ensuite conservées localement, même si l’API ne sauvegarde pas les exemples.

## Pages

Les images suivantes sont des **maquettes illustratives** des pages prévues; ce ne sont pas des captures de l’application en cours d’exécution.

### Accueil

![Maquette de la page Accueil](images/01-accueil.svg)

### Mes tâches

![Maquette de la page Mes tâches](images/02-mes-taches.svg)

### Exemples

![Maquette de la page Exemples](images/03-exemples.svg)

## Navigation, patrons et données

- **Accueil :** tableau de bord — `EasyTasks/src/app/home/home.component.html`.
- **Mes tâches :** formulaire et liste — `EasyTasks/src/app/Tasks/tasks.component.html`.
- **Exemples :** données vérifiées de l’API, état de chargement, gestion des erreurs et ajout à la liste personnelle — `EasyTasks/src/app/Examples/examples.component.html`.
- **Navigation :** menu inférieur — `EasyTasks/src/app/app.component.html`; routes — `EasyTasks/src/app/app.routes.ts`.
- **Données personnelles :** stockage local avec `ApplicationSettings`.
- **API de démonstration :** Angular `HttpClient` appelle `https://jsonplaceholder.typicode.com/todos?_limit=10`.

## Technologies et plugins

- NativeScript Core (`@nativescript/core`) pour les contrôles mobiles et le stockage local.
- NativeScript Angular (`@nativescript/angular`) pour les pages, les formulaires et la navigation.
- Angular `HttpClient` et RxJS pour l’appel asynchrone à l’API.
- Gabarit de départ : `@nativescript/template-blank-ng`.
- Aucun plugin externe additionnel.

## Lancer sur Android

Dans le dossier `EasyTasks`, exécuter `npm install`, démarrer un émulateur Android, puis lancer `ns run android`.

## État de vérification

La compilation Android a réussi. Le test des interactions reste à refaire sur un émulateur stable : l’émulateur utilisé affichait « System UI isn’t responding ».

