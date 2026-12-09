<div align="center">

<img src="b300155086/images/aura-banner.svg" alt="AURA â€” Personal Intelligence" width="100%" />

# AURA â€” Personal Intelligence

**Your world. In harmony.**

Un assistant personnel mobile qui rÃ©unit intelligence artificielle, finances, organisation et productivitÃ© dans une expÃ©rience unifiÃ©e.

![NativeScript](https://img.shields.io/badge/NativeScript-20232A?logo=nativescript&logoColor=C4B5FD)
![Angular](https://img.shields.io/badge/Angular-20232A?logo=angular&logoColor=C4B5FD)
![TypeScript](https://img.shields.io/badge/TypeScript-20232A?logo=typescript&logoColor=C4B5FD)
![Node.js](https://img.shields.io/badge/Node.js-20232A?logo=nodedotjs&logoColor=C4B5FD)
![Android](https://img.shields.io/badge/Android-20232A?logo=android&logoColor=C4B5FD)
![Version](https://img.shields.io/badge/Version-1.0-7955B8)

**Tarek Akli Â· 300155086 Â· INF1083 Â· CollÃ¨ge BorÃ©al**

[PrÃ©sentation](#prÃ©sentation) Â· [Interfaces](#interfaces) Â· [Architecture](#architecture) Â· [Installation](#installation) Â· [Limites](#limites-et-perspectives)

</div>

---

## PrÃ©sentation

AURA est une application mobile dÃ©veloppÃ©e dans le cadre du projet final INF1083. Elle centralise plusieurs besoins du quotidien : consulter la mÃ©tÃ©o, gÃ©rer ses finances, planifier ses tÃ¢ches, se concentrer et dialoguer avec un assistant intelligent.

Le projet associe une interface NativeScript Angular Ã  un serveur Express qui communique avec Google Gemini. Certaines fonctionnalitÃ©s sont traitÃ©es localement, sans solliciter le modÃ¨le gÃ©nÃ©ratif.

## Interfaces

Quatre planches de prÃ©sentation illustrent les douze Ã©crans d'AURA. Les visuels promotionnels sont rÃ©alisÃ©s Ã  partir des captures de l'application, avec des cadres de smartphones et une identitÃ© graphique commune.

### 01 â€” Visual Experience

<div align="center">
  <img src="b300155086/images/interface-banner-1.png" alt="AURA â€” Welcome, Obsidian Dark et Porcelain Light" width="100%" />
</div>

Ã‰cran de bienvenue, tableau de bord sombre et tableau de bord clair : une expÃ©rience cohÃ©rente dans les deux thÃ¨mes.

### 02 â€” Personal Intelligence

<div align="center">
  <img src="b300155086/images/interface-banner-2.png" alt="AURA â€” Assistant, Live Voice et historique des conversations" width="100%" />
</div>

Assistant conversationnel, interaction vocale avec sphÃ¨re animÃ©e et historique consultable des conversations.

### 03 â€” Everyday Essentials

<div align="center">
  <img src="b300155086/images/interface-banner-3.png" alt="AURA â€” Finance, Weather, Planner et Focus" width="100%" />
</div>

Gestion des finances, mÃ©tÃ©o de Toronto, planification des tÃ¢ches et minuteur de concentration rÃ©unis dans une seule application.

### 04 â€” Profile & Security

<div align="center">
  <img src="b300155086/images/interface-banner-4.png" alt="AURA â€” Profile, Privacy and Security" width="100%" />
</div>

Personnalisation de l'apparence, activation de Smart Memory, gestion des souvenirs et suppression de l'historique local.

> Les banniÃ¨res sont des montages promotionnels gÃ©nÃ©rÃ©s Ã  partir des captures fournies ; de lÃ©gÃ¨res diffÃ©rences graphiques peuvent exister par rapport Ã  l'application. La mÃ©tÃ©o est configurÃ©e pour Toronto et le profil ne constitue pas un systÃ¨me de comptes authentifiÃ©s.

## FonctionnalitÃ©s

| Module | FonctionnalitÃ©s |
| :--- | :--- |
| Dashboard | Vue synthÃ©tique des finances, de la mÃ©tÃ©o, des tÃ¢ches et du focus |
| Finance | Revenus, dÃ©penses, solde et stockage local |
| Aura Assistant | Conversations Gemini, rÃ©ponses locales, copie des rÃ©ponses et historique |
| Live Voice | SynthÃ¨se vocale Gemini Sulafat, solution de secours Android, reconnaissance vocale et sphÃ¨re animÃ©e |
| Smart Memory | MÃ©morisation de prÃ©fÃ©rences et rÃ©cupÃ©ration de contexte pertinent, activation/dÃ©sactivation |
| Planner | Gestion des tÃ¢ches et suivi de progression |
| Focus | Minuteur de concentration et animation du cercle de progression |
| Weather | DonnÃ©es Open-Meteo pour Toronto, cache de cinq minutes et actualisation manuelle |
| Profile | ThÃ¨mes, paramÃ¨tres de confidentialitÃ© et suppression des donnÃ©es locales |

## Design system

| Couleur | Code | Usage |
| :--- | :--- | :--- |
| Obsidian | `#09090E` | ArriÃ¨re-plan sombre |
| Lavender | `#C4B5FD` | Accent sombre |
| Porcelain | `#F7F5F0` | ArriÃ¨re-plan clair |
| Purple | `#7955B8` | Accent clair |

L'interface privilÃ©gie des cartes arrondies, une navigation infÃ©rieure fixe, des icÃ´nes Lucide et une identitÃ© Orbit. Les animations de la sphÃ¨re et du minuteur sont rÃ©alisÃ©es dans des WebView.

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

| Couche | Technologies et responsabilitÃ©s |
| :--- | :--- |
| Frontend | NativeScript, Angular, TypeScript, Signals, CSS |
| Navigation | Onglets et tiroir de conversations personnalisÃ©s |
| Backend | Node.js, Express, dotenv, Google Gen AI SDK |
| DonnÃ©es | ApplicationSettings, cache audio sur le serveur |
| Services externes | Google Gemini, Open-Meteo |
| Design | Lucide, HTML/CSS/JavaScript dans les WebView |

### Organisation du projet

```text
300155086/
â”œâ”€â”€ b300155086/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ app/
â”‚   â”‚   â”‚   â”œâ”€â”€ home/
â”‚   â”‚   â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”‚   â””â”€â”€ models/icons.ts
â”‚   â”‚   â”œâ”€â”€ assets/
â”‚   â”‚   â”‚   â”œâ”€â”€ orb/sphere.html
â”‚   â”‚   â”‚   â””â”€â”€ focus/ring.html
â”‚   â”‚   â”œâ”€â”€ fonts/lucide.ttf
â”‚   â”‚   â””â”€â”€ app.css
â”‚   â”œâ”€â”€ images/
â”‚   â””â”€â”€ README.md
â””â”€â”€ aura-backend/
    â”œâ”€â”€ server.mjs
    â”œâ”€â”€ package.json
    â””â”€â”€ .env.example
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

### PrÃ©requis

- Node.js et npm compatibles avec les dÃ©pendances du projet
- NativeScript CLI et environnement Android (SDK, JDK, Ã©mulateur)
- ClÃ© Google Gemini valide pour les fonctionnalitÃ©s gÃ©nÃ©ratives

Depuis le dossier `300155086`, ouvrir deux terminaux.

**Terminal 1 â€” Backend**

```powershell
cd aura-backend
npm ci
Copy-Item .env.example .env
code .env
```

Renseigner la clÃ© API dans `.env`. Si `.env.example` n'est pas encore disponible, crÃ©er ce fichier de configuration en utilisant les variables suivantes :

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

**Terminal 2 â€” Frontend**

```powershell
cd b300155086
npm ci
ns run android
```

L'Ã©mulateur Android accÃ¨de au serveur local via `http://10.0.2.2:3000`. Un appareil physique nÃ©cessite une configuration rÃ©seau diffÃ©rente. Le backend actuel Ã©coute sur la boucle locale de l'ordinateur.

### API

| MÃ©thode | Route | Description |
| :--- | :--- | :--- |
| GET | `/health` | VÃ©rification du serveur |
| POST | `/api/chat` | GÃ©nÃ©ration de rÃ©ponse conversationnelle |
| POST | `/api/voice` | GÃ©nÃ©ration audio WAV encodÃ©e en Base64 |

## SÃ©curitÃ© et confidentialitÃ©

- ClÃ© Gemini conservÃ©e cÃ´tÃ© serveur, dans un fichier `.env` exclu du suivi Git.
- Limitation des requÃªtes, taille des requÃªtes et dÃ©lais d'attente.
- En-tÃªtes HTTP de protection et gestion des erreurs.
- PossibilitÃ© de dÃ©sactiver la rÃ©cupÃ©ration automatique des souvenirs et de supprimer les souvenirs ou les conversations locales.

Les messages et le contexte pertinent peuvent Ãªtre transmis Ã  Gemini. Le stockage local de l'application et le cache audio ne bÃ©nÃ©ficient pas d'un chiffrement applicatif dÃ©diÃ©. La suppression locale ne supprime pas les donnÃ©es Ã©ventuellement conservÃ©es par les services externes ni le cache audio serveur.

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

Les interfaces, les rÃ©ponses Gemini, les rÃ©ponses mÃ©tÃ©o locales et les en-tÃªtes HTTP ont fait l'objet de vÃ©rifications pendant le dÃ©veloppement. Les tests complets du mode vocal sur appareil physique, les suppressions de donnÃ©es et la validation exhaustive des deux thÃ¨mes restent Ã  effectuer. Le dernier audit backend observÃ© ne signalait aucune vulnÃ©rabilitÃ© ; des alertes frontend restent Ã  traiter.

## Limites et perspectives

- Recherche Web en temps rÃ©el non intÃ©grÃ©e : envisagÃ©e pour une prochaine version.
- MÃ©tÃ©o actuellement configurÃ©e pour Toronto.
- DisponibilitÃ© des fonctionnalitÃ©s Gemini soumise aux quotas, au rÃ©seau et aux modÃ¨les accessibles.
- Reconnaissance vocale sur appareil physique Ã  valider ; iOS non validÃ©.
- Renforcement du stockage sÃ©curisÃ©, limitation du cache audio et traitement des dÃ©pendances frontend Ã  poursuivre.

## Auteur

**Tarek Akli** â€” Ã‰tudiant en Techniques des systÃ¨mes informatiques  
CollÃ¨ge BorÃ©al Â· Campus de Toronto  
INF1083 â€” Projet final Â· 300155086

<div align="center">

---

**AURA.**  
*Designed for your everyday.*

</div>

