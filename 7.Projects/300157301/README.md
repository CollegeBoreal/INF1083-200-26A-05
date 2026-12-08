# MovieApp – Application mobile de films

**Cours :** INF1083 – Angular et NativeScript  
**Étudiant :** 300157301  
**Projet :** MovieApp

## 1. Présentation du projet

MovieApp est une application mobile développée avec Angular et NativeScript. Elle permet de consulter une liste de films, de rechercher un film par son titre et de gérer une liste de films favoris.

## 2. Fonctionnalités

L'application comprend trois pages principales :

- **Accueil :** affiche cinq films avec leur titre, leur description et leur note.
- **Recherche :** permet de rechercher un film à partir de son titre.
- **Favoris :** permet d'ajouter et de retirer des films d'une liste personnelle.

## 3. Technologies utilisées

- Angular
- NativeScript
- TypeScript
- Tailwind CSS
- Git et GitHub

## 4. Données utilisées

Les informations des films sont enregistrées directement dans le projet sous forme de données locales. Le service MovieService assure l'affichage, la recherche et la gestion des favoris.

## 5. Captures d'écran

### Page d'accueil

![Page d'accueil](images/accueil.png)

### Page de recherche

![Page de recherche](images/recherche.png)

### Page des favoris

![Page des favoris](images/favoris.png)

*Les images présentées sont des maquettes illustratives de l'interface.*

## 6. Compilation

Le projet a été compilé pour Android avec la commande :

`ns build android`

La compilation s'est terminée avec succès et le fichier APK a été généré.

## 7. Conclusion

Ce projet m'a permis de mettre en pratique mes connaissances en Angular et NativeScript, notamment la création de composants, la navigation entre plusieurs pages, l'utilisation d'un service et la gestion des données avec les signaux Angular.