# B300150411 — Projet Angular INF1083

Application pédagogique en français pour pratiquer les composants Angular, le data binding,
les événements, les directives, le routage et un appel HTTP vers une API REST publique.

## Lancer sous Windows PowerShell

Depuis la racine du dépôt GitHub, exécute :

```powershell
cd 3.Angular/300150411/B300150411
node --version
npm.cmd ci
npm.cmd start
```

Ouvre ensuite <http://localhost:4200/>. Pour arrêter le serveur, appuie sur **Ctrl+C**.
`npm.cmd ci` installe les versions verrouillées dans `package-lock.json`; il n’est pas nécessaire d’installer Angular CLI globalement.

## Construire l’application

```powershell
npm.cmd run build
```

Les fichiers générés sont placés dans `dist/`.

## Prérequis

Angular 22 prend en charge Node.js `^22.22.3`, `^24.15.0` ou `^26.0.0`.
Le projet a été préparé avec Node.js 26.13.1, npm 11.20.0 et Angular CLI 22.2.7.
La page **Exemples Angular** appelle JSONPlaceholder et nécessite une connexion Internet; l’accueil reste disponible hors ligne.
