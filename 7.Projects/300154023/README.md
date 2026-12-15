# 🛡️ CyberVeille — veille des vulnérabilités activement exploitées

> Projet mobile · INF1083 — Développement d'applications

| | |
|---|---|
| **Étudiant** | Ngouontche Silaje Michel Stive |
| **Matricule** | 300154023 |
| **GitHub** | [Silaje123](https://github.com/Silaje123) |
| **Programme** | Techniques des systèmes informatiques — Collège Boréal |
| **Projet** | `b300154023` |
| **Plateforme** | Android (NativeScript 9 · Angular 22) |

<p align="center">
  <img src="images/01-tableau-de-bord.png" width="230">
  <img src="images/06-detail-cve.png" width="230">
  <img src="images/04-filtre-rancongiciels.png" width="230">
</p>

---

## 📋 Résumé

**CyberVeille** est une application mobile de **veille en cybersécurité** destinée aux techniciens en informatique et aux étudiants en systèmes informatiques.

Chaque jour, des failles de sécurité sont exploitées par des attaquants. L'agence américaine de cybersécurité (**CISA**) publie le catalogue **KEV** (*Known Exploited Vulnerabilities*) : la liste officielle des vulnérabilités **réellement exploitées**, avec l'action corrective à appliquer et une date limite. CyberVeille rend ce catalogue consultable sur un téléphone :

- un **tableau de bord** résume la situation (nombre de vulnérabilités, ajouts récents, liens avec les rançongiciels, fournisseurs les plus touchés) ;
- la **recherche** permet de vérifier en quelques secondes si un produit administré (Windows, Cisco, VMware, Fortinet…) est concerné ;
- la **fiche de détail** affiche la description, l'action requise et le score **EPSS** (probabilité d'exploitation) obtenu en direct ;
- les **favoris** permettent de suivre des vulnérabilités précises, **même hors ligne**.

**But :** aider un administrateur de systèmes à **prioriser les mises à jour** : corriger d'abord ce que les attaquants exploitent déjà.

---

## 🎨 Design manuel (maquette)

La maquette ci-dessous a été conçue avant le développement : 4 onglets, une page de détail commune, la palette de couleurs et le flux des données.

<img src="images/00-maquette.png" alt="Maquette des écrans de CyberVeille" width="100%">

**Identité visuelle**

| Couleur | Code | Utilisation |
|---|---|---|
| Marine | `#0B1F3A` | Barre d'action, barre d'onglets, boutons principaux |
| Cyan | `#00B4D8` | Accent, graphiques, onglet actif |
| Rouge | `#E63946` | Rançongiciels, score EPSS critique |
| Orange | `#F4A261` | Alerte (ajouts récents, EPSS élevé) |
| Vert | `#2A9D8F` | EPSS modéré |

L'application a son propre **nom** (« CyberVeille » sous l'icône) et sa propre **icône adaptative** : un bouclier cyan avec un trou de serrure sur fond marine (`ic_launcher_foreground.xml`).

<img src="images/12-icone-application.png" alt="Icône CyberVeille sur l'écran d'accueil" width="500">

---

## ✅ Exigences du projet

| Exigence | Réalisation |
|---|---|
| Résumé du projet | Section [Résumé](#-résumé) |
| Nom de l'application | **CyberVeille** |
| Design manuel | [Maquette](#-design-manuel-maquette) (`images/00-maquette.png`) |
| Patron (*template*) | `@nativescript/template-tab-navigation-ng` |
| Plugins | `@nativescript/social-share` + modules natifs de `@nativescript/core` (voir [Plugins](#-plugins-et-modules)) |
| **Minimum 3 pages** | **4 onglets** (Tableau, Vulnérabilités, Favoris, À propos) **+ 1 page de détail** |
| **Accès à une base de données (API)** | **2 API REST** : catalogue KEV de la CISA et API EPSS de FIRST.org, + stockage local sur l'appareil |

---

## 🧩 Patron (template)

```powershell
ns create b300154023 --template @nativescript/template-tab-navigation-ng
```

| Patron | Pourquoi |
|---|---|
| `@nativescript/template-tab-navigation-ng` | Navigation par **onglets** en bas de l'écran, avec Angular. Chaque onglet a sa propre pile de navigation (`page-router-outlet` nommé), ce qui permet d'ouvrir une fiche de détail dans n'importe quel onglet sans perdre sa position. |

Les 3 onglets d'exemple du patron (Home, Browse, Search) ont été **remplacés** par les 4 modules de CyberVeille.

---

## 🔌 Plugins et modules

| Plugin / module | Source | Utilisation dans CyberVeille |
|---|---|---|
| [`@nativescript/social-share`](https://market.nativescript.org/plugins/@nativescript/social-share) | Marché NativeScript | Bouton **Partager** : envoie la fiche d'une vulnérabilité par courriel, Teams, SMS… (feuille de partage native d'Android) |
| `@nativescript/angular` — `NativeScriptHttpClientModule` | NativeScript | Appels HTTP vers les API REST |
| `@nativescript/angular` — `NativeScriptFormsModule` | NativeScript | Liaison des champs de formulaire |
| `@nativescript/core` — `ApplicationSettings` | NativeScript | Enregistrement des **favoris** sur l'appareil |
| `@nativescript/core` — `knownFolders` / `File` | NativeScript | **Copie hors ligne** du catalogue (fichier JSON dans le dossier Documents de l'application) |
| `@nativescript/core` — `Utils.openUrl` | NativeScript | Ouverture de la fiche NVD et des références dans le navigateur |
| `@nativescript/theme` | Patron | Thème de base, personnalisé par le système de design de CyberVeille |
| `rxjs` | Angular | `Observable`, `map`, `catchError`, `shareReplay`… |

Installation du plugin :

```powershell
npm install @nativescript/social-share --save
```

<img src="images/13-compilation.png" alt="Versions, plugins et compilation" width="800">

---

## 🌐 Accès aux données (API)

### 1. Catalogue KEV — CISA

```text
GET https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
```

Fichier JSON public (≈ 1,9 Mo, **1 826 vulnérabilités** au 11 décembre 2026), sans clé d'API. Chaque entrée contient : `cveID`, `vendorProject`, `product`, `vulnerabilityName`, `dateAdded`, `shortDescription`, `requiredAction`, `dueDate`, `knownRansomwareCampaignUse`, `notes`, `cwes`.

### 2. Score EPSS — FIRST.org

```text
GET https://api.first.org/data/v1/epss?cve=CVE-2021-44228
```

```json
{ "data": [ { "cve": "CVE-2021-44228", "epss": "0.999990000", "percentile": "1.000000000", "date": "2026-12-12" } ] }
```

L'**EPSS** (*Exploit Prediction Scoring System*) est la probabilité qu'une vulnérabilité soit exploitée dans les 30 prochains jours. Il est demandé **en direct** à l'ouverture de chaque fiche.

### 3. Stockage local

| Donnée | Stockage | Rôle |
|---|---|---|
| Catalogue complet | Fichier `kev-catalogue.json` (`knownFolders.documents()`) | Fonctionnement **hors ligne** |
| Favoris | `ApplicationSettings` (clé `cyberveille.favoris`) | Liste des CVE suivies |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    KEV[(API CISA KEV)] -->|HttpClient| KS[KevService]
    KS <-->|lecture / écriture| CACHE[(Cache local<br/>kev-catalogue.json)]
    EPSS[(API FIRST EPSS)] -->|HttpClient| ES[EpssService]
    FS[FavorisService] <--> AS[(ApplicationSettings)]

    KS --> T[Tableau]
    KS --> V[Vulnérabilités]
    KS --> F[Favoris]
    KS --> A[À propos]
    FS --> F
    T & V & F --> D[Détail]
    ES --> D
    FS --> D
    D -->|social-share| P[Partage natif]
```

- **Services** (`core/services`) : toute la logique de données. Ils exposent des **signals** Angular (`signal`, `computed`) ; les écrans se mettent à jour automatiquement quand les données changent.
- **Modules d'onglet** (`tableau`, `vulnerabilites`, `favoris`, `apropos`) : chargés à la demande (*lazy loading*), chacun avec son routage `default` et `detail/:id`.
- **Module partagé** (`shared`) : la page **Détail**, la ligne de liste `VulnItem` et le pipe `dateFr` sont réutilisés par tous les onglets.

### Structure du code

```text
b300154023/
├── App_Resources/Android/src/main/
│   ├── AndroidManifest.xml               ← clavier masqué au démarrage
│   └── res/
│       ├── drawable/ic_launcher_foreground.xml   ← icône bouclier
│       ├── values/strings.xml            ← nom « CyberVeille »
│       ├── values/colors.xml             ← couleurs de la marque
│       ├── xml/network_security.xml
│       └── raw/avast_root.pem            ← développement seulement (voir Défis)
└── src/
    ├── _app-common.scss                  ← système de design (cartes, KPI, badges…)
    └── app/
        ├── app.component.html            ← TabView : 4 onglets
        ├── app-routing.module.ts         ← 4 outlets nommés, lazy loading
        ├── app.module.ts                 ← NativeScriptHttpClientModule
        ├── core/
        │   ├── models/vulnerabilite.ts   ← interfaces Vulnerabilite, CatalogueKev, ScoreEpss
        │   └── services/
        │       ├── kev.service.ts        ← téléchargement, cache, statistiques, recherche
        │       ├── epss.service.ts       ← score EPSS d'une CVE
        │       └── favoris.service.ts    ← favoris persistants
        ├── shared/
        │   ├── detail.component.*        ← fiche complète d'une vulnérabilité
        │   ├── vuln-item.component.*     ← ligne de liste
        │   ├── date-fr.pipe.ts           ← « 2026-12-11 » → « 11 déc. 2026 »
        │   └── shared.module.ts
        ├── tableau/                      ← onglet 1
        ├── vulnerabilites/               ← onglet 2
        ├── favoris/                      ← onglet 3
        └── apropos/                      ← onglet 4
```

---

## 📱 Les pages de l'application

### 1. Tableau de bord

Indicateurs clés calculés à partir du catalogue, graphique à barres des 5 fournisseurs les plus touchés et 5 derniers ajouts (touchables). Le bouton ⟳ de la barre d'action force une mise à jour.

| Indicateurs et graphique | Derniers ajouts |
|:---:|:---:|
| <img src="images/01-tableau-de-bord.png" width="260"> | <img src="images/02-tableau-derniers-ajouts.png" width="260"> |

### 2. Vulnérabilités — recherche et filtre

Les 1 826 vulnérabilités, de la plus récente à la plus ancienne. La **barre de recherche** filtre en temps réel (CVE, fournisseur, produit ou nom) et l'**interrupteur** n'affiche que les vulnérabilités utilisées par des **rançongiciels**. Une barre rouge et un badge les signalent dans la liste.

| Liste complète | Filtre rançongiciels (364) | Recherche « log4j » |
|:---:|:---:|:---:|
| <img src="images/03-liste-vulnerabilites.png" width="230"> | <img src="images/04-filtre-rancongiciels.png" width="230"> | <img src="images/05-recherche-log4j.png" width="230"> |

### 3. Détail d'une vulnérabilité

Accessible depuis le tableau de bord, la liste et les favoris. Exemple : **Log4Shell** (CVE-2021-44228), la célèbre faille de la bibliothèque Java Log4j.

- en-tête : fournisseur, nom, date d'ajout, échéance, rançongiciel, faiblesses CWE ;
- **score EPSS en direct** avec une jauge colorée (vert < 10 %, orange < 50 %, rouge ≥ 50 %) ;
- description, **action requise** et références (touchables) ;
- boutons **Favori**, **Partager** (plugin social-share) et **Voir la fiche complète sur NVD**.

| Haut de la fiche | Actions (favori actif) | Partage natif |
|:---:|:---:|:---:|
| <img src="images/06-detail-cve.png" width="230"> | <img src="images/07-detail-actions.png" width="230"> | <img src="images/08-partage.png" width="230"> |

### 4. Favoris

Les vulnérabilités suivies, enregistrées sur l'appareil avec `ApplicationSettings`. Elles restent après la fermeture de l'application. Si la liste est vide, un message explique comment ajouter un favori.

<img src="images/09-favoris.png" width="260">

### 5. À propos

Mission de l'application, état des données (version du catalogue, source : Internet ou copie hors ligne, nombre de favoris), bouton de mise à jour, sources officielles, technologies et auteur.

<img src="images/10-a-propos.png" width="260">

### Mode hors ligne

Test réalisé en **coupant le Wi-Fi et les données** de l'émulateur (`adb shell svc wifi disable` / `svc data disable`) : le téléchargement échoue, CyberVeille charge sa copie locale et l'indique par la mention **« hors ligne »** sous le titre.

```text
CONSOLE LOG: KEV : échec du téléchargement (0), lecture du cache
```

<img src="images/11-mode-hors-ligne.png" width="260">

---

## ▶️ Installation et exécution

Prérequis : Node.js, NativeScript CLI 9, JDK 21, Android SDK et un émulateur Android.

```powershell
cd b300154023
npm install
ns run android
```

Commandes de vérification :

```powershell
ns --version           # 9.1.2
ns doctor android      # vérifie l'environnement Android
adb devices            # émulateur détecté : emulator-5554
adb logcat -s JS       # messages console de l'application
```

---

## 🧠 Défis techniques et solutions

| Défi | Solution |
|---|---|
| **Angular 22 fonctionne sans zone.js par défaut** : une réponse HTTP ne rafraîchit pas l'écran toute seule. | Tout l'état est stocké dans des **signals** (`signal`, `computed`) : l'écran se met à jour dès qu'une valeur change. |
| **Les 4 onglets démarrent en même temps** et lançaient chacun le téléchargement du catalogue (4 téléchargements de 1,9 Mo). | La requête en cours est **partagée** avec `shareReplay(1)` : un seul téléchargement, vérifié dans la console. |
| **Le réseau peut manquer** (sous-sol, avion, panne). | Copie du catalogue dans un fichier local après chaque téléchargement ; en cas d'échec, `catchError` la recharge automatiquement. |
| **Le clavier s'ouvrait au démarrage** : Android donne le focus à la barre de recherche de l'onglet 2, créé en arrière-plan. | `windowSoftInputMode="stateHidden"` dans le manifeste et `clearFocus()` sur la barre de recherche à son chargement. |
| **Le thème met une majuscule à chaque mot** (« Ajoutées En 30 Jours »). | `text-transform: none` sur `Label`, `Button`, `TabView`… |
| **Erreur de typage du gabarit** : `(itemTap)` est typé `Event` par le compilateur Angular au lieu de `ItemEventData`. | La méthode reçoit `unknown` et convertit en `ItemEventData`. |
| **L'antivirus Avast** du poste de développement intercepte le HTTPS ; Android refusait son certificat (erreur HTTP 0). | Certificat racine d'Avast déclaré dans `network_security.xml`, **uniquement dans `<debug-overrides>`** : la version publiée (*release*) n'est pas touchée. |

---

## 🚀 Améliorations possibles

- Notification lorsqu'une vulnérabilité touchant un produit suivi est ajoutée au catalogue (tâche en arrière-plan) ;
- liste de « mes produits » pour filtrer automatiquement le tableau de bord ;
- tri de la liste par score EPSS ;
- version iOS (le code Angular est déjà multiplateforme).

---

## 📚 Sources

- CISA — [Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- FIRST.org — [Exploit Prediction Scoring System (EPSS)](https://www.first.org/epss/)
- NIST — [National Vulnerability Database](https://nvd.nist.gov/)
- [Marché des plugins NativeScript](https://market.nativescript.org)
- [Documentation NativeScript](https://docs.nativescript.org/)

---

**INF1083 — Projet mobile | Ngouontche Silaje Michel Stive | 300154023**
