# 🔄 RxJS avec NativeScript Angular

**Étudiant :** Nabil  
**Numéro étudiant :** 300151732  
**Cours :** INF1083-200-26A-05

---

# Introduction

RxJS est une bibliothèque utilisée par Angular pour gérer les opérations asynchrones à l'aide des Observables. Dans ce laboratoire, une application NativeScript Angular utilisant un modèle à onglets a été créée. L'application permet d'effectuer une recherche de pays à partir d'une capitale en utilisant une API REST et les mécanismes RxJS.

---

# Objectifs

- Comprendre le rôle de RxJS;
- Utiliser les Observables;
- Consommer une API REST;
- Utiliser HttpClient;
- Utiliser les formulaires Angular;
- Exploiter le data binding;
- Afficher dynamiquement une collection de données.

---

## 1. Création du projet NativeScript

Le projet a été créé à partir du modèle NativeScript Angular avec navigation par onglets.

Commande utilisée :

```powershell
ns create b300151732 --template @nativescript/template-tab-navigation-ng
```

### Figure 1 – Création du projet

<p align="center">
  <a href="images/01-ns-create.png">
    <img src="images/01-ns-create.png" width="700">
  </a>
</p>

---

## 2. Structure du projet

Une fois le projet généré, la structure contient les onglets Home, Browse et Search.

### Figure 2 – Structure du projet

<p align="center">
  <a href="images/02-structure.png">
    <img src="images/02-structure.png" width="700">
  </a>
</p>

---

## 3. Création du dossier Shared

Le dossier Shared contient les classes communes utilisées par l'application.

### Figure 3 – Dossier Shared

<p align="center">
  <a href="images/03-shared.png">
    <img src="images/03-shared.png" width="700">
  </a>
</p>

Les fichiers suivants ont été ajoutés :

- country.ts
- apicall.service.ts
- data.service.ts

---

## 4. Configuration du module principal

Le module HttpClient a été ajouté afin de permettre les appels HTTP vers l'API.

### Figure 4 – Configuration de HttpClient

<p align="center">
  <a href="images/04-app-module.png">
    <img src="images/04-app-module.png" width="700">
  </a>
</p>

L'importation du module :

```typescript
NativeScriptHttpClientModule
```

permet l'utilisation de HttpClient dans les services Angular.

---

## 5. Modification du composant Search

Le composant Search a été modifié afin d'utiliser le service d'accès aux données.

### Figure 5 – SearchComponent

<p align="center">
  <a href="images/05-search-ts.png">
    <img src="images/05-search-ts.png" width="700">
  </a>
</p>

Le composant effectue un appel au service puis traite les données reçues sous forme d'Observable.

---

## 6. Modification du template Search

Le template a été modifié afin d'inclure :

- un champ de saisie;
- un bouton de recherche;
- une liste d'affichage des résultats.

### Figure 6 – Template Search

<p align="center">
  <a href="images/06-search-html.png">
    <img src="images/06-search-html.png" width="700">
  </a>
</p>

Les mécanismes Angular utilisés sont :

```typescript
[(ngModel)]
(tap)
[items]
```

---

## 7. Activation des formulaires Angular

Le module NativeScriptFormsModule a été ajouté afin de permettre l'utilisation de ngModel.

### Figure 7 – Configuration des formulaires

<p align="center">
  <a href="images/07-search-module.png">
    <img src="images/07-search-module.png" width="700">
  </a>
</p>

---

## 8. Test de l'application

L'application a été exécutée sur un émulateur Android.

Une recherche a été effectuée à l'aide du mot :

```text
Ottawa
```

### Figure 8 – Résultat de la recherche

<p align="center">
  <a href="images/08-recherche.png">
    <img src="images/08-recherche.png" width="450">
  </a>
</p>

Le résultat retourné est :

```text
Canada
Ottawa
```

---

## 9. Validation du fonctionnement de RxJS

La console démontre que les données ont été récupérées avec succès sous forme d'Observable puis affichées dans l'application.

### Figure 9 – Résultat retourné par l'API

<p align="center">
  <a href="images/09-console.png">
    <img src="images/09-console.png" width="700">
  </a>
</p>

Les données retournées correspondent au pays associé à la capitale recherchée.

---

# Conclusion

Cette activité a permis d'utiliser RxJS dans une application NativeScript Angular afin de consommer une API REST. Les concepts de formulaires Angular, de data binding, d'Observable, de services Angular et de requêtes HTTP ont été mis en pratique. L'application développée est capable de rechercher un pays à partir de sa capitale et d'afficher les résultats dans une liste dynamique.

---

# Références

- https://rxjs-dev.firebaseapp.com/guide/overview
- https://angular.io/guide/forms-overview
- https://rapidapi.com
- https://docs.nativescript.org/angular/ng-framework-modules/http
