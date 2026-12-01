I sent the README file but you may want to read the actual text. Here's the full content:


# MétéoBoréal 🌤️

Application mobile de météo développée avec **NativeScript + Angular** pour le cours **INF1083 — Développement d'applications mobiles** (Collège Boréal).

## Description

MétéoBoréal affiche la météo actuelle et les prévisions pour n'importe quelle ville dans le monde. L'utilisateur peut chercher des villes et enregistrer ses favoris sur son téléphone.

## Captures d'écran

| Aujourd'hui | Prévisions | Villes |
|:---:|:---:|:---:|
| ![Aujourd'hui](screenshots/aujourdhui.png) | ![Prévisions](screenshots/previsions.png) | ![Villes](screenshots/villes.png) |
| Météo actuelle de Toronto | Prévisions sur 7 jours | Recherche + favoris |

## Fonctionnalités

- **3 onglets** (template Tab Navigation) :
  - **Aujourd'hui** — météo actuelle de Toronto (température, vent, humidité, description) + les prochains jours.
  - **Prévisions** — prévisions sur 7 jours avec emoji, date et températures min/max.
  - **Villes** — recherche de villes et gestion des favoris (sauvegardés sur l'appareil).
- **Accès à une API** : données météo en temps réel via l'API gratuite Open-Meteo (prévisions + géocodage), sans clé.
- **Persistance locale** : les villes favorites sont enregistrées avec `ApplicationSettings`.
- **Plugins** : `@nativescript/core` (Http, ApplicationSettings), `@nativescript/angular`, `NativeScriptFormsModule`.

## Technologies

| Élément | Choix |
|---|---|
| Framework | NativeScript 9 + Angular |
| Template | `@nativescript/template-tab-navigation-ng` |
| API | Open-Meteo (forecast + geocoding) |
| Base de données | ApplicationSettings (stockage local) |
| Langage | TypeScript |

## Structure du projet

    src/app/
      home/      → onglet « Aujourd'hui »
      browse/    → onglet « Prévisions »
      search/    → onglet « Villes »
      shared/
        meteo.service.ts   → appels à l'API Open-Meteo + logique météo

Le service `meteo.service.ts` contient :
- `meteo(lat, lon)` — météo actuelle + prévisions 7 jours.
- `chercherVille(nom)` — recherche de villes par nom (géocodage).
- `decrire(code)` — convertit le code météo WMO en texte et emoji.

## Lancer le projet

    npm install
    ns run android

## API utilisée

- **Prévisions** : `https://api.open-meteo.com/v1/forecast`
- **Recherche de villes** : `https://geocoding-api.open-meteo.com/v1/search`

Aucune clé API n'est requise — Open-Meteo est gratuit pour un usage non commercial.
