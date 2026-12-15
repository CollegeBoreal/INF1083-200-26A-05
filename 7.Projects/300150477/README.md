# NEXUS — Assistant intelligent de mobilité urbaine

**Projet INF1083 · Anis Benabbas · 300150477**

NEXUS est une application Android qui aide à préparer un déplacement à Toronto. Elle permet de rechercher une destination, de consulter la météo, de comparer trois modes de transport depuis le Musée royal de l’Ontario et d’enregistrer des lieux dans ses favoris.

## Les trois écrans

| Onglet | Fonctionnalités |
| --- | --- |
| **Explorer** | Recherche de destinations avec Geoapify, météo actuelle et ressentie avec Open-Meteo, accès à la comparaison et ajout aux favoris. |
| **Itinéraires** | Comparaison à pied, en voiture et en transport en commun. Chaque trajet disponible affiche sa durée et sa distance, avec un bouton pour l’ouvrir dans Google Maps. |
| **Favoris** | Consultation et actualisation des destinations sauvegardées dans MongoDB par l’intermédiaire de l’API NEXUS. |

L’estimation du carburant suppose une consommation de **8 L/100 km** et un prix de **1,50 $ CA/L**. Elle exclut le stationnement et les péages. La marche est affichée à **0 $ CA**. Le tarif du transport en commun est affiché comme indisponible.

## Architecture et dépendances

L’application NativeScript envoie ses requêtes HTTP au serveur Node.js avec Express. Le serveur appelle les services externes pour la recherche, les itinéraires et la météo. Il lit et écrit les favoris dans MongoDB.

| Élément | Technologie |
| --- | --- |
| Template mobile | NativeScript Blank |
| Interface Android | JavaScript, XML et composants `@nativescript/core` |
| Serveur et accès aux données | Node.js, `express`, pilote `mongodb` et `dotenv` |
| Services externes | [Geoapify](https://www.geoapify.com/), [Open-Meteo](https://open-meteo.com/) et [Google Maps](https://maps.google.com/) |

## Lancer le projet sur Android

Prérequis. Node.js et npm, MongoDB, NativeScript CLI (`ns`), Android SDK et ADB, téléphone Android avec débogage USB activé.

### 1. Démarrer l’API

Depuis le dossier `300150477`, ouvre PowerShell et installe les dépendances.

```powershell
Set-Location .\api
npm ci
```

Crée un fichier local `api/.env` avec `MONGODB_URI` pour ta connexion MongoDB et `GEOAPIFY_API_KEY` pour ta clé Geoapify. Le serveur utilise le port `3000` pour la démonstration. Conserve le fichier `.env` et ses secrets sur ta machine.

```powershell
node .\server.mjs
```

### 2. Installer et ouvrir l’application

Branche ton téléphone en USB et accepte l’autorisation de débogage. Depuis le dossier `300150477`, ouvre une deuxième fenêtre PowerShell et exécute les commandes suivantes. Laisse le serveur tourner.

```powershell
adb devices
adb reverse tcp:3000 tcp:3000
Set-Location .\Nexus
npm ci
ns build android
adb install -r .\platforms\android\app\build\outputs\apk\debug\app-debug.apk
```

Ouvre ensuite **NEXUS** sur le téléphone. Les commandes ADB ci-dessus supposent qu’un seul appareil est connecté.

## API REST

| Méthode | Route | Rôle |
| --- | --- | --- |
| `GET` | `/api/places?q=CN%20Tower` | Rechercher une destination et obtenir ses coordonnées. |
| `POST` | `/api/routes/compare` | Comparer les trajets entre les coordonnées `origin` et `destination`. |
| `GET` | `/api/favorites` | Lire les favoris enregistrés dans MongoDB. |
| `POST` | `/api/favorites` | Enregistrer une destination à partir de son nom et de son adresse. |

## Démonstration

1. Ouvrir **Explorer**, consulter la météo et rechercher **CN Tower, Toronto**.
2. Appuyer sur **Comparer les trajets** pour voir les trois modes de déplacement depuis le Musée royal de l’Ontario.
3. Ouvrir le trajet à pied dans **Google Maps**.
4. Revenir dans **Explorer**, rechercher **Union Station, Toronto**, l’ajouter aux favoris et vérifier sa présence dans **Favoris**.

## Captures d’écran

| Accueil et météo | Recherche de destination |
| --- | --- |
| ![Accueil avec la météo de Toronto](images/01-accueil.png) | ![Recherche d’une destination dans Explorer](images/02-recherche.png) |

| Comparaison des trajets | Navigation |
| --- | --- |
| ![Comparaison des modes de déplacement](images/03-comparaison.png) | ![Trajet ouvert dans Google Maps](images/04-navigation.png) |

| Test de l’API | Favoris |
| --- | --- |
| ![Vérification de l’API NEXUS](images/05-api-nexus.png) | ![Destinations enregistrées dans les favoris](images/06-favoris.png) |
