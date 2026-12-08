<div align="center">

<img src="images/aura-banner.svg" alt="AURA — Personal Intelligence" width="100%" />

# AURA — Personal Intelligence

**Your world. In harmony.**

Un assistant personnel mobile qui réunit intelligence artificielle, finances, organisation et productivité dans une expérience unifiée.

![NativeScript](https://img.shields.io/badge/NativeScript-20232A?logo=nativescript&logoColor=C4B5FD)
![Angular](https://img.shields.io/badge/Angular-20232A?logo=angular&logoColor=C4B5FD)
![TypeScript](https://img.shields.io/badge/TypeScript-20232A?logo=typescript&logoColor=C4B5FD)
![Node.js](https://img.shields.io/badge/Node.js-20232A?logo=nodedotjs&logoColor=C4B5FD)
![Android](https://img.shields.io/badge/Android-20232A?logo=android&logoColor=C4B5FD)
![Version](https://img.shields.io/badge/Version-1.0-7955B8)

**Tarek Akli · 300155086 · INF1083 · Collège Boréal**

[Présentation](#présentation) · [Interfaces](#interfaces) · [Architecture](#architecture) · [Installation](#installation) · [Limites](#limites-et-perspectives)

</div>

---

## Présentation

AURA est une application mobile développée dans le cadre du projet final INF1083. Elle centralise plusieurs besoins du quotidien : consulter la météo, gérer ses finances, planifier ses tâches, se concentrer et dialoguer avec un assistant intelligent.

Le projet associe une interface NativeScript Angular à un serveur Express qui communique avec Google Gemini. Certaines fonctionnalités sont traitées localement, sans solliciter le modèle génératif.

## Interfaces

Quatre planches de présentation illustrent les douze écrans d'AURA. Les visuels promotionnels sont réalisés à partir des captures de l'application, avec des cadres de smartphones et une identité graphique commune.

### 01 — Visual Experience

<div align="center">
  <img src="images/interface-banner-1.png" alt="AURA — Welcome, Obsidian Dark et Porcelain Light" width="100%" />
</div>

Écran de bienvenue, tableau de bord sombre et tableau de bord clair : une expérience cohérente dans les deux thèmes.

### 02 — Personal Intelligence

<div align="center">
  <img src="images/interface-banner-2.png" alt="AURA — Assistant, Live Voice et historique des conversations" width="100%" />
</div>

Assistant conversationnel, interaction vocale avec sphère animée et historique consultable des conversations.

### 03 — Everyday Essentials

<div align="center">
  <img src="images/interface-banner-3.png" alt="AURA — Finance, Weather, Planner et Focus" width="100%" />
</div>

Gestion des finances, météo de Toronto, planification des tâches et minuteur de concentration réunis dans une seule application.

### 04 — Profile & Security

<div align="center">
  <img src="images/interface-banner-4.png" alt="AURA — Profile, Privacy and Security" width="100%" />
</div>

Personnalisation de l'apparence, activation de Smart Memory, gestion des souvenirs et suppression de l'historique local.

> Les bannières sont des montages promotionnels générés à partir des captures fournies ; de légères différences graphiques peuvent exister par rapport à l'application. La météo est configurée pour Toronto et le profil ne constitue pas un système de comptes authentifiés.

## Fonctionnalités

| Module | Fonctionnalités |
| :--- | :--- |
| Dashboard | Vue synthétique des finances, de la météo, des tâches et du focus |
| Finance | Revenus, dépenses, solde et stockage local |
| Aura Assistant | Conversations Gemini, réponses locales, copie des réponses et historique |
| Live Voice | Synthèse vocale Gemini Sulafat, solution de secours Android, reconnaissance vocale et sphère animée |
| Smart Memory | Mémorisation de préférences et récupération de contexte pertinent, activation/désactivation |
| Planner | Gestion des tâches et suivi de progression |
| Focus | Minuteur de concentration et animation du cercle de progression |
| Weather | Données Open-Meteo pour Toronto, cache de cinq minutes et actualisation manuelle |
| Profile | Thèmes, paramètres de confidentialité et suppression des données locales |

## Design system

| Couleur | Code | Usage |
| :--- | :--- | :--- |
| Obsidian | `#09090E` | Arrière-plan sombre |
| Lavender | `#C4B5FD` | Accent sombre |
| Porcelain | `#F7F5F0` | Arrière-plan clair |
| Purple | `#7955B8` | Accent clair |

L'interface privilégie des cartes arrondies, une navigation inférieure fixe, des icônes Lucide et une identité Orbit. Les animations de la sphère et du minuteur sont réalisées dans des WebView.

## Architecture

```mermaid
flowchart TD
    U[Utilisateur] --> UI[NativeScript Angular]
    UI --> L[Services locaux]
    L --> S[ApplicationSettings]
    L --> W[Open-Meteo]
    UI --> API[Express API]
    API --> G[Google Gemini - Chat]
    API --> T[Gemini TTS - Sulafat]
    T --> C[Cache audio local]
    API --> UI
```

| Couche | Technologies et responsabilités |
| :--- | :--- |
| Frontend | NativeScript, Angular, TypeScript, Signals, CSS |
| Navigation | Onglets et tiroir de conversations personnalisés |
| Backend | Node.js, Express, dotenv, Google Gen AI SDK |
| Données | ApplicationSettings, cache audio sur le serveur |
| Services externes | Google Gemini, Open-Meteo |
| Design | Lucide, HTML/CSS/JavaScript dans les WebView |

### Organisation du projet

```text
300155086/
├── b300155086/
│   ├── src/
│   │   ├── app/
│   │   │   ├── home/
│   │   │   ├── services/
│   │   │   └── models/icons.ts
│   │   ├── assets/
│   │   │   ├── orb/sphere.html
│   │   │   └── focus/ring.html
│   │   ├── fonts/lucide.ttf
│   │   └── app.css
│   ├── images/
│   └── README.md
└── aura-backend/
    ├── server.mjs
    ├── package.json
    └── .env.example
```

### Flux de navigation

```mermaid
flowchart LR
    W[Welcome] --> H[Home]
    H <--> F[Finance]
    H <--> A[Aura]
    H <--> P[Planner]
    H <--> R[Profile]
    H --> M[Weather]
    H --> O[Focus]
    A --> V[Live Voice]
    A --> C[Conversation History]
    R --> D[Privacy and Security]
```

## Installation

### Prérequis

- Node.js et npm compatibles avec les dépendances du projet
- NativeScript CLI et environnement Android (SDK, JDK, émulateur)
- Clé Google Gemini valide pour les fonctionnalités génératives

Depuis le dossier `300155086`, ouvrir deux terminaux.

**Terminal 1 — Backend**

```powershell
cd aura-backend
npm ci
Copy-Item .env.example .env
code .env
```

Renseigner la clé API dans `.env`. Si `.env.example` n'est pas encore disponible, créer ce fichier de configuration en utilisant les variables suivantes :

```ini
GEMINI_API_KEY=YOUR_API_KEY
GEMINI_MODEL=gemini-3.5-flash-lite
GEMINI_FALLBACK_MODEL=
GEMINI_TTS_MODEL=gemini-2.5-flash-preview-tts
GEMINI_TTS_VOICE=Sulafat
PORT=3000
```

```powershell
node server.mjs
```

**Terminal 2 — Frontend**

```powershell
cd b300155086
npm ci
ns run android
```

L'émulateur Android accède au serveur local via `http://10.0.2.2:3000`. Un appareil physique nécessite une configuration réseau différente. Le backend actuel écoute sur la boucle locale de l'ordinateur.

### API

| Méthode | Route | Description |
| :--- | :--- | :--- |
| GET | `/health` | Vérification du serveur |
| POST | `/api/chat` | Génération de réponse conversationnelle |
| POST | `/api/voice` | Génération audio WAV encodée en Base64 |

## Sécurité et confidentialité

- Clé Gemini conservée côté serveur, dans un fichier `.env` exclu du suivi Git.
- Limitation des requêtes, taille des requêtes et délais d'attente.
- En-têtes HTTP de protection et gestion des erreurs.
- Possibilité de désactiver la récupération automatique des souvenirs et de supprimer les souvenirs ou les conversations locales.

Les messages et le contexte pertinent peuvent être transmis à Gemini. Le stockage local de l'application et le cache audio ne bénéficient pas d'un chiffrement applicatif dédié. La suppression locale ne supprime pas les données éventuellement conservées par les services externes ni le cache audio serveur.

## Tests et validation

```powershell
# Frontend
npx tsc --noEmit
npm audit --omit=dev

# Backend (depuis aura-backend)
node --check server.mjs
npm audit --omit=dev
Invoke-RestMethod http://127.0.0.1:3000/health
```

Les interfaces, les réponses Gemini, les réponses météo locales et les en-têtes HTTP ont fait l'objet de vérifications pendant le développement. Les tests complets du mode vocal sur appareil physique, les suppressions de données et la validation exhaustive des deux thèmes restent à effectuer. Le dernier audit backend observé ne signalait aucune vulnérabilité ; des alertes frontend restent à traiter.

## Limites et perspectives

- Recherche Web en temps réel non intégrée : envisagée pour une prochaine version.
- Météo actuellement configurée pour Toronto.
- Disponibilité des fonctionnalités Gemini soumise aux quotas, au réseau et aux modèles accessibles.
- Reconnaissance vocale sur appareil physique à valider ; iOS non validé.
- Renforcement du stockage sécurisé, limitation du cache audio et traitement des dépendances frontend à poursuivre.

## Auteur

**Tarek Akli** — Étudiant en Techniques des systèmes informatiques  
Collège Boréal · Campus de Toronto  
INF1083 — Projet final · 300155086

<div align="center">

---

**AURA.**  
*Designed for your everyday.*

</div>
