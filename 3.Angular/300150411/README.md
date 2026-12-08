# Rapport de laboratoire — Introduction à Angular

**Étudiant :** Bourhane Kessouri
**Matricule :** 300150411
**Programme :** Techniques des systèmes informatiques
**Cours :** INF1083 — Développement d’applications
**Projet :** `B300150411`

---

## Objectif

Ce laboratoire présente les bases d’Angular à travers une application simple qui fonctionne dans un navigateur. Elle montre comment organiser une application avec des composants et des routes, lier les données de TypeScript à HTML, répondre à un clic et demander des données à une API REST.

## Préparer et lancer le projet

Le code exécutable se trouve dans le dossier **B300150411**. Depuis la racine du dépôt, ouvre PowerShell et saisis :

```powershell
cd 3.Angular/300150411/B300150411
node --version
npm.cmd ci
npm.cmd start
```

Ensuite, ouvre <http://localhost:4200/>. Pour arrêter l’application, appuie sur **Ctrl+C**.

Pour produire une compilation de l’application :

```powershell
npm.cmd run build
```

Les dépendances exactes sont conservées dans `package-lock.json`; `npm.cmd ci` les installe à partir de ce fichier. Une installation globale d’Angular CLI n’est pas requise.

**Environnement utilisé :** Node.js 26.13.1, npm 11.20.0 et Angular CLI 22.2.7. Angular 22 prend en charge Node.js `^22.22.3`, `^24.15.0` et `^26.0.0`.

## Fonctionnalités réalisées

- Le composant **Accueil** affiche le nom, le matricule et le programme. Le nom modifiable utilise `ngModel`; le bouton **Dire bonjour** déclenche un événement et affiche un message.
- L’interpolation affiche les propriétés TypeScript. Les blocs `@if` et `@for` montrent une condition et une liste.
- Le composant **Exemples** est accessible par le routeur. Une route inconnue redirige vers l’accueil.
- La page **Exemples Angular** utilise `HttpClient` pour obtenir cinq utilisateurs de démonstration de JSONPlaceholder. Elle montre le chargement, les résultats ou une erreur avec un bouton pour réessayer.
- Les deux pages sont en français et s’adaptent aux petits écrans.

La page d’exemple API nécessite Internet. La page d’accueil ne dépend pas de ce service.

## Captures de l’environnement et de la création du projet

### Vérification des versions installées

![Versions de Node.js, npm et Angular CLI](images/999.png)

### Création du projet Angular

![Création de B300150411 avec Angular CLI](images/7777.png)

### Préparation du dossier étudiant

![Préparation des dossiers de remise](images/1234444.png)

## Structure principale

```text
B300150411/
├── src/app/
│   ├── accueil/       # Accueil, data binding et événement
│   ├── exemples/      # Appel HTTP à l’API REST
│   ├── app.routes.ts  # Routes Angular
│   └── app.config.ts  # Routeur et HttpClient
├── package.json
└── package-lock.json
```

## Conclusion

Le code, les instructions d’exécution et les dépendances verrouillées sont remis ensemble. L’enseignant peut installer le projet et le lancer avec les commandes indiquées plus haut.
