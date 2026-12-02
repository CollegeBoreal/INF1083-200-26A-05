# Laboratoire 3 — Introduction à Angular

**Yanis Nait Idir · 300157374 · INF1083**

Le projet `B300157374` est une application Web Angular créée avec le routage activé et des feuilles de style CSS. La page d’accueil affiche le titre **Bienvenue INF1083**, mon nom, mon matricule et un bouton de salutation.

## Environnement

J’ai utilisé Windows 64 bits, Angular CLI 22.3.0, Node.js 26.13.1 et npm 11.20.0.

## Lancer le projet

Depuis le dossier qui contient ce README, exécuter dans PowerShell :

```powershell
cd .\B300157374
npm.cmd ci
npm.cmd start
```

Ouvrir [http://localhost:4200/](http://localhost:4200/).

## Composant, routage et interaction

- Le composant `Accueil` sépare la logique TypeScript, le modèle HTML et le style CSS.
- Dans `accueil.html`, l’interpolation `{{ titre }}` affiche la valeur définie dans `accueil.ts`.
- Dans `app.routes.ts`, la route vide affiche `Accueil` à l’emplacement de `<router-outlet>`.
- La liaison `(click)="saluer()"` appelle la méthode `saluer()` qui ouvre une boîte de dialogue.

## Vérification dans Edge

La compilation a réussi. À l’adresse locale, la page d’accueil s’affiche et le clic sur **Cliquez-moi** ouvre le message **Bonjour !**.

## Captures

### 1. Vérification de l’environnement

![Vérification de l’environnement](images/01-environnement-angular.png)

### 2. Création du projet

![Création du projet](images/02-creation-projet-angular.png)

### 3. Génération du composant Accueil

![Génération du composant Accueil](images/03-composant-accueil.png)

### 4. Configuration de la route et lancement du serveur

![Configuration de la route et lancement du serveur](images/04-serveur-angular.png)

### 5. Page d’accueil

![Page d’accueil](images/05-page-accueil-angular.png)

### 6. Message affiché après le clic

![Message affiché après le clic](images/06-test-bouton-angular.png)
