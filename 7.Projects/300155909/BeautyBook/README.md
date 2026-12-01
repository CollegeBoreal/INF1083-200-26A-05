# BeautyBook — L'élégance Beauty

**Projet mobile NativeScript** — Collège Boréal  
**Répertoire étudiant :** `300155909`

## 1. Présentation du projet

BeautyBook est une application mobile de réservation pour **L'élégance Beauty**, un salon de beauté au style élégant et moderne. L'application permet aux clientes de découvrir les prestations du salon, consulter les prix, demander un rendez-vous et consulter leur profil.

**Identité visuelle**
- Rose poudré : `#E8B7C3`
- Beige : `#F4EBDD`
- Doré : `#B89555`
- Texte foncé : `#463A3D`

## 2. Nom de l'application

**BeautyBook — L'élégance Beauty**

## 3. Pages / navigation

Le projet contient quatre pages (minimum requis : trois) :

1. **Accueil** (`home`) — présentation du salon et accès rapide aux fonctions.
2. **Prestations** (`services`) — liste des soins, catégories et tarifs indicatifs.
3. **Réservation** (`booking`) — formulaire pour choisir une prestation, un nom, une date et une heure; envoi à l'API.
4. **Profil** (`profile`) — coordonnées de démonstration et rappel du concept de compte cliente.

La navigation est réalisée avec les pages NativeScript et `Frame.navigate`.

## 4. Technologie, templates et plugins

### Technologie
- NativeScript
- TypeScript
- XML UI (NativeScript Core)
- CSS NativeScript
- API REST avec Express

### Templates / patrons utilisés
- **Page template** : une paire `*.ts` + `*.xml` pour chaque écran.
- **Navigation pattern** : navigation entre pages avec `Frame.navigate`.
- **Service pattern** : `src/services/api-service.ts` centralise les appels HTTP.
- **Data-driven UI** : les prestations affichées proviennent de l'API.
- **Configuration pattern** : l'URL de l'API est centralisée dans `src/config.ts`.

### Plugins / dépendances
- `@nativescript/core` : composants UI, navigation et requêtes réseau.
- `express` : serveur API REST.
- `cors` : autorise les requêtes depuis l'application mobile.
- `uuid` : identifiant unique des réservations.

> Les dépendances listées sont installées avec npm. Aucun plugin natif payant n'est requis pour cette version de démonstration.

## 5. API et base de données

Le dossier `api/` contient une API REST Express et un fichier `db.json` qui sert de stockage de démonstration.

Endpoints :
- `GET /api/services` — retourne les prestations.
- `GET /api/bookings` — retourne les réservations.
- `POST /api/bookings` — crée une réservation.

L'API utilise `db.json` comme petite base de données JSON pour la démonstration du cours. Pour un déploiement réel, il faudra utiliser une base de données hébergée et sécuriser les données clientes.

### Démarrer l'API
```bash
cd api
npm install
npm start
```
Par défaut, l'API écoute sur `http://0.0.0.0:3000`.

### Configurer l'application
Modifier `src/config.ts` et remplacer `API_BASE_URL` par l'adresse IP locale de l'ordinateur qui exécute le serveur, par exemple :
```ts
export const API_BASE_URL = "http://192.168.1.25:3000";
```
Le téléphone et l'ordinateur doivent être sur le même réseau Wi-Fi. Ne pas utiliser `localhost` depuis un téléphone : il désigne le téléphone lui-même.

## 6. Installation et exécution de l'application

Prérequis : Node.js, npm, NativeScript CLI et un émulateur Android ou un appareil configuré.

```bash
npm install
ns run android
```

Pour iOS, utiliser un Mac avec Xcode :
```bash
ns run ios
```

## 7. Structure du projet

```text
BeautyBook/
├── README.md
├── package.json
├── tsconfig.json
├── nativescript.config.ts
├── src/
│   ├── app.ts
│   ├── app-root.xml
│   ├── app.css
│   ├── config.ts
│   ├── services/api-service.ts
│   └── pages/
│       ├── home/home.ts + home.xml
│       ├── services/services.ts + services.xml
│       ├── booking/booking.ts + booking.xml
│       └── profile/profile.ts + profile.xml
├── api/
│   ├── package.json
│   ├── server.js
│   └── db.json
└── images/
    └── README.md
```

## 8. Limites et améliorations possibles

- Ajouter une authentification cliente.
- Ajouter une vraie base de données (SQLite, PostgreSQL ou Firebase).
- Ajouter la disponibilité en temps réel et les notifications.
- Ajouter les images réelles des prestations et un logo officiel.
- Ajouter la validation avancée et la protection des données personnelles.

## 9. Note de démonstration

Les tarifs, prestations et coordonnées inclus sont des exemples pour le prototype scolaire. Ils ne représentent pas une offre commerciale réelle.
