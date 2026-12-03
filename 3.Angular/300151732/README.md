# 🚀 Introduction à Angular

**Étudiant :** Nabil  
**Numéro étudiant :** 300151732  
**Cours :** INF1083-200-26A-05  
**Date :** Décembre 2026

---

# Introduction

Angular est un framework développé par Google qui permet de créer des applications Web modernes, dynamiques et réactives. Grâce à son architecture basée sur les composants, Angular facilite le développement d'interfaces utilisateur réutilisables et maintenables.

Dans le cadre de ce laboratoire, un environnement Angular complet a été mis en place. Les différentes étapes ont permis d'installer Angular CLI, de créer un projet, de comprendre la structure de l'application, de développer un composant personnalisé, d'utiliser le data binding ainsi que les événements et l'affichage dynamique de listes.

---

# Objectifs

À la fin de cette activité, les objectifs suivants ont été atteints :

- Comprendre le rôle d'Angular;
- Installer Angular CLI;
- Créer une application Angular;
- Comprendre les composants Angular;
- Utiliser le Data Binding;
- Gérer les événements utilisateur;
- Afficher dynamiquement une liste de données;
- Comprendre les bases du développement d'applications Web modernes.

---

# Table des matières

1. Création de la structure du projet
2. Vérification de Node.js et npm
3. Installation d'Angular CLI
4. Création du projet Angular
5. Démarrage du serveur Angular
6. Première exécution de l'application
7. Structure du projet Angular
8. Création d'un composant
9. Premier composant personnalisé
10. Gestion des événements
11. Affichage dynamique d'une liste
12. Conclusion

---

## 1. Création de la structure du projet

La première étape consistait à créer le dossier de travail contenant le fichier README ainsi qu'un répertoire destiné aux captures d'écran.

### Figure 1 – Structure du projet

<p align="center">
  <a href="images/01-structure-projet.png">
    <img src="images/01-structure-projet.png" width="650">
  </a>
</p>

*Création du dossier étudiant, du fichier README.md et du dossier images.*

---

## 2. Vérification de Node.js et npm

Avant d'installer Angular, il est nécessaire de vérifier la présence de Node.js et npm, qui constituent les dépendances principales du framework.

### Figure 2 – Validation de Node.js et npm

<p align="center">
  <a href="images/02-node-npm.png">
    <img src="images/02-node-npm.png" width="650">
  </a>
</p>

*Les commandes permettent de confirmer la disponibilité de Node.js et npm sur le système.*

---

## 3. Installation d'Angular CLI

Angular CLI est l'outil officiel permettant de créer, exécuter et gérer les projets Angular.

Commande utilisée :

```powershell
npm install -g @angular/cli
```

Validation :

```powershell
ng --version
```

### Figure 3 – Installation d'Angular CLI

<p align="center">
  <a href="images/03-angular-cli.png">
    <img src="images/03-angular-cli.png" width="650">
  </a>
</p>

*Angular CLI version 22.3.0 a été installé avec succès.*

---

## 4. Création du projet Angular

Une nouvelle application Angular a été créée à l'aide de la commande :

```powershell
ng new B300151732
```

Angular a ensuite généré la structure initiale du projet ainsi que toutes les dépendances nécessaires.

### Figure 4 – Création du projet Angular

<p align="center">
  <a href="images/04-angular-create-success.png">
    <img src="images/04-angular-create-success.png" width="650">
  </a>
</p>

*Création réussie du projet Angular B300151732.*

---

## 5. Démarrage du serveur Angular

Le serveur de développement Angular a été démarré afin d'exécuter l'application localement.

Commande utilisée :

```powershell
ng serve
```

### Figure 5 – Démarrage du serveur Angular

<p align="center">
  <a href="images/05-angular-serve.png">
    <img src="images/05-angular-serve.png" width="650">
  </a>
</p>

*Le serveur Angular est lancé avec succès sur le port 4200.*

---

## 6. Première exécution de l'application

Après le démarrage du serveur, l'application a été accessible dans le navigateur à l'adresse :

```text
http://localhost:4200
```

### Figure 6 – Application Angular par défaut

<p align="center">
  <a href="images/06-angular-app.png">
    <img src="images/06-angular-app.png" width="800">
  </a>
</p>

*Page d'accueil générée automatiquement par Angular lors de la création du projet.*

---

## 7. Structure du projet Angular

L'application Angular est organisée en plusieurs fichiers et dossiers. Le répertoire `src/app` contient la logique principale de l'application.

### Figure 7 – Structure du dossier src/app

<p align="center">
  <a href="images/07-structure-angular.png">
    <img src="images/07-structure-angular.png" width="650">
  </a>
</p>

*Visualisation des principaux fichiers générés par Angular.*

---

## 8. Création d'un composant Angular

Un composant nommé **accueil** a été créé à l'aide de la commande :

```powershell
ng generate component accueil
```

### Figure 8 – Création du composant accueil

<p align="center">
  <a href="images/08-composant-accueil.png">
    <img src="images/08-composant-accueil.png" width="650">
  </a>
</p>

*Création automatique des fichiers associés au composant accueil.*

---

## 9. Premier composant personnalisé

Le composant a été modifié afin d'utiliser le Data Binding Angular pour afficher dynamiquement un message de bienvenue.

### Figure 9 – Premier composant Angular

<p align="center">
  <a href="images/09-premier-composant.png">
    <img src="images/09-premier-composant.png" width="800">
  </a>
</p>

*Affichage du message Bonjour B300151732 grâce au Data Binding.*

---

## 10. Gestion des événements

Angular permet de réagir aux actions de l'utilisateur à l'aide d'événements. Un bouton a été ajouté afin de déclencher une action lors d'un clic.

### Figure 10 – Gestion d'un événement click

<p align="center">
  <a href="images/10-evenement-click.png">
    <img src="images/10-evenement-click.png" width="800">
  </a>
</p>

*Ajout d'un bouton permettant d'interagir avec l'application.*

---

## 11. Affichage dynamique d'une liste

Une liste d'utilisateurs a ensuite été affichée dynamiquement à partir d'un tableau défini dans le composant TypeScript.

### Figure 11 – Affichage dynamique des données

<p align="center">
  <a href="images/11-liste-utilisateurs.png">
    <img src="images/11-liste-utilisateurs.png" width="800">
  </a>
</p>

*Les données sont affichées automatiquement grâce aux mécanismes de rendu d'Angular.*

---

# Conclusion

Ce laboratoire a permis de découvrir les bases du framework Angular. L'installation de l'environnement de développement, la création d'une application, la gestion des composants, l'utilisation du Data Binding, la gestion des événements ainsi que l'affichage dynamique d'informations ont été réalisés avec succès.

Grâce à ces différentes activités, une meilleure compréhension du fonctionnement d'Angular a été obtenue et une base solide a été établie pour le développement d'applications Web plus complexes.

---

# Références

- Angular : https://angular.dev
- Angular CLI : https://angular.dev/tools/cli
- Roadmap Frontend Developer : https://roadmap.sh/frontend
- Node.js : https://nodejs.org
