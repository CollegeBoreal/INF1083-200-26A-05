# 🌍 AfriGuide — Le guide mobile des pays d'Afrique

![NativeScript](https://img.shields.io/badge/NativeScript-9-65ADF1?logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22_standalone-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Plateforme-Android-3DDC84?logo=android&logoColor=white)

| | |
|---|---|
| 👤 **Étudiant** | Souleymane Barry |
| 🆔 **Numéro** | 300141685 |
| 📚 **Cours** | INF1083 — Programmation mobile (Collège Boréal) |
| 📱 **Application** | **AfriGuide** (projet `B300141685`) |

---

## 📝 Résumé du projet

**AfriGuide** est une application mobile NativeScript + Angular qui permet de **découvrir les pays d'Afrique**.
Elle affiche les **54 pays** du continent avec leur **drapeau, capitale, population, langues et monnaie**.
Elle donne aussi la **météo en direct** de chaque capitale.

L'utilisateur peut :

- 🔎 **rechercher** un pays ou une capitale et **filtrer par région** (Nord, Ouest, Centre, Est, Sud) ;
- ⭐ voir un **« pays du jour »** qui change chaque jour ;
- ❤️ ajouter des pays à ses **favoris**, qui restent enregistrés sur le téléphone ;
- 📤 **partager** la fiche d'un pays (WhatsApp, SMS, courriel…) ;
- 🗺️ ouvrir la capitale dans **Google Maps** ou lire l'article **Wikipédia**.

Les données viennent de **ma propre API JSON** (hébergée sur GitHub), de **Open-Meteo** pour la météo et de **FlagCDN** pour les drapeaux. Si Internet est coupé, l'appli passe en **mode hors ligne** avec une copie locale des données.

---

## 🎨 Design manuel (maquette)

J'ai dessiné la maquette avant de coder. Couleurs : **vert** `#1E8449`, **orange** `#E67E22` et **sable** `#FDF6EC`, inspirées des couleurs africaines.

![Maquette AfriGuide](images/00-maquette.png)

---

## 📱 Pages de l'application (5 pages, 4 onglets)

| # | Page | Route | Description |
|:-:|------|-------|-------------|
| 1 | 🏠 **Accueil** | `/accueil` | Bannière, statistiques (nombre de pays, population totale, favoris), **pays du jour** avec météo |
| 2 | 🌍 **Pays** | `/pays` | Liste des pays avec **barre de recherche** et **filtres par région** |
| 3 | 📄 **Fiche détail** | `/pays/:code` | Drapeau, capitale, population, langues, monnaie, **météo en direct**, favoris, partage, carte, Wikipédia |
| 4 | ❤️ **Favoris** | `/favoris` | Pays enregistrés localement, avec suppression |
| 5 | ℹ️ **À propos** | `/apropos` | Auteur, technologies et sources de données |

La navigation se fait avec une **barre d'onglets en bas** (composant partagé `app-nav`).
Les fiches détail s'ouvrent avec une **transition « slide »**.

---

## 🧩 Templates (patrons) utilisés

| Patron | Utilisation |
|--------|-------------|
| **`@nativescript/template-blank-ng`** | Gabarit de départ NativeScript 9 + Angular 22 (`ns create … --template @nativescript/template-blank-ng`) |
| **Composants autonomes (standalone)** | Chaque page importe elle-même ce dont elle a besoin, sans `NgModule` |
| **Angular sans Zone (zoneless)** | Mise à jour de l'écran avec `ChangeDetectorRef.markForCheck()` après chaque appel API |
| **Nouveau control flow** | `@if` / `@for` dans les gabarits HTML |
| **Navigation par onglets (bottom navigation)** | Barre d'onglets réutilisable `NavBarComponent` |
| **Master / Detail** | Liste des pays (`/pays`) ➜ fiche détail (`/pays/:code`) |
| **Service + injection de dépendances** | `PaysService`, `MeteoService`, `FavorisService` (`providedIn: 'root'`) |
| **Observable (RxJS)** | Appels HTTP asynchrones, cache avec `shareReplay` |

Composants UI NativeScript utilisés : `ActionBar`, `NavigationButton`, `ListView`, `SearchBar`, `ScrollView`,
`GridLayout`, `StackLayout`, `Image`, `ActivityIndicator`, `Button`, `Label`.

---

## 🔌 Plugins

| Plugin | Rôle dans l'application | Installation |
|--------|------------------------|--------------|
| **`@nativescript/social-share`** | Bouton **📤 Partager** sur la fiche d'un pays | `ns plugin add @nativescript/social-share` |
| **`@nativescript/theme`** | Thème de base (CSS) de l'interface | `npm install @nativescript/theme` |
| `@nativescript/core` → `ApplicationSettings` | Stockage local des **favoris** | inclus |
| `@nativescript/core` → `Utils.openUrl` | Ouverture de **Google Maps** et **Wikipédia** | inclus |
| `@nativescript/angular` → `provideNativeScriptHttpClient` | Requêtes **HTTP** vers les API (HttpClient) | inclus |

> 🔗 Plugins trouvés sur https://market.nativescript.org

---

## 🗄️ Accès aux données (API + stockage local)

### 1. API JSON AfriGuide — liste des pays (ma propre API)

```
GET https://raw.githubusercontent.com/CollegeBoreal/INF1083-200-26A-05/main/7.Projects/300141685/api/pays-afrique.json
```

- J'ai créé ma **propre API REST** : un fichier [`api/pays-afrique.json`](api/pays-afrique.json) avec les **54 pays d'Afrique**, servi en JSON par GitHub.
- Chaque pays contient : code ISO, nom et nom officiel en français, capitale et sa position (latitude/longitude), population (estimation 2024), région, langues et monnaies.
- La réponse est mise en **cache** : l'API n'est appelée qu'**une seule fois** par session.
- 🟠 **Mode hors ligne** : si l'API ne répond pas en 8 secondes, l'appli utilise une **copie locale** des données (`pays-afrique.data.ts`). L'écran indique la source utilisée (🟢 API en ligne / 🟠 mode hors ligne).

```json
{
  "code": "GIN", "code2": "gn",
  "nom": "Guinée", "nomOfficiel": "République de Guinée",
  "capitale": "Conakry", "latitude": 9.51, "longitude": -13.71,
  "population": 14800000, "sousRegion": "Afrique de l'Ouest",
  "langues": ["Français"], "monnaies": ["Franc guinéen (FG)"]
}
```

> 💡 Au départ, j'utilisais l'API REST Countries. Sa version gratuite (v3.1) a été arrêtée pendant le projet et la nouvelle version demande une clé. J'ai donc créé ma propre API pour que l'appli reste **gratuite, rapide et fiable**.

### 1 bis. FlagCDN — drapeaux

```
GET https://flagcdn.com/w320/{code2}.png      (ex. https://flagcdn.com/w320/gn.png)
```

### 2. Open-Meteo — météo en direct

```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code
```

- J'envoie la position de la capitale, fournie par mon API (`latitude`, `longitude`).
- Les codes météo WMO sont convertis en **texte français et en emoji** (☀️ 🌤️ 🌧️ ⛈️…).

### 3. Stockage local — favoris

- Les codes des pays favoris (ex. `["GIN","SEN"]`) sont enregistrés avec **`ApplicationSettings`**.
- Ils **restent après la fermeture** de l'application.

> ✅ Toutes les API utilisées sont **gratuites** et **sans clé**.

```mermaid
flowchart LR
    A[📱 Pages Angular] --> B[PaysService]
    A --> C[MeteoService]
    A --> D[FavorisService]
    B -->|HTTP GET| E[(🌍 API JSON AfriGuide<br/>GitHub)]
    B -.->|si hors ligne| H[(📦 Copie locale)]
    A -->|image| I[(🏳️ FlagCDN)]
    C -->|HTTP GET| F[(🌦️ Open-Meteo API)]
    D -->|lecture / écriture| G[(💾 ApplicationSettings)]
```

---

## 🏗️ Structure du projet

```
B300141685/src/
├── main.ts                         # démarrage : bootstrapApplication + HttpClient + routeur (zoneless)
├── app.css                         # styles globaux (palette AfriGuide)
└── app/
    ├── app.routes.ts               # routes : accueil, pays, pays/:code, favoris, apropos
    ├── app.component.ts / .html    # <page-router-outlet>
    ├── data/
    │   └── pays-afrique.data.ts    # copie locale de l'API (mode hors ligne)
    ├── models/
    │   └── pays.model.ts           # interfaces PaysJson, Pays et Meteo
    ├── services/
    │   ├── pays.service.ts         # API JSON GitHub + cache + mode hors ligne
    │   ├── meteo.service.ts        # API Open-Meteo
    │   └── favoris.service.ts      # favoris (ApplicationSettings)
    ├── shared/
    │   └── nav-bar.component.ts    # barre d'onglets du bas
    └── pages/
        ├── accueil/                # 🏠 Accueil + pays du jour
        ├── pays/                   # 🌍 Liste + recherche + filtres
        ├── detail/                 # 📄 Fiche détail + météo
        ├── favoris/                # ❤️ Favoris
        └── apropos/                # ℹ️ À propos
```

---

## ⚙️ Installation et exécution

```powershell
cd 7.Projects\300141685
ns create B300141685 --template @nativescript/template-blank-ng
cd B300141685
ns plugin add @nativescript/social-share
npm install @nativescript/theme
# copier le dossier src de ce dépôt, puis :
ns run android
```

---

## 📸 Captures d'écran (émulateur Android)

| 🏠 Accueil | 🌍 Liste des pays | 📄 Fiche détail |
|:---:|:---:|:---:|
| <img src="images/01-accueil.png" width="230"> | <img src="images/02-pays.png" width="230"> | <img src="images/03-detail.png" width="230"> |

| 🔎 Recherche / filtre | ❤️ Favoris | ℹ️ À propos |
|:---:|:---:|:---:|
| <img src="images/04-recherche.png" width="230"> | <img src="images/05-favoris.png" width="230"> | <img src="images/06-apropos.png" width="230"> |

---

## ✅ Exigences du projet

- [x] Répertoire avec mon 🆔 `300141685`, un `README.md` et un dossier `images`
- [x] Bref résumé du projet
- [x] Nom de l'application : **AfriGuide**
- [x] Design manuel (maquette)
- [x] Templates (patrons) utilisés
- [x] Plugins utilisés
- [x] **Minimum 3 pages** ➜ 5 pages, dont 4 onglets
- [x] **Accès à une base de données (API)** ➜ ma propre API JSON + Open-Meteo + FlagCDN + stockage local

---

## 🚀 Améliorations futures

- 🧠 Quiz « Devine le drapeau » 
- 🌙 Mode sombre
- 🇬🇧 Version anglaise (plugin `@nativescript/localize`)
