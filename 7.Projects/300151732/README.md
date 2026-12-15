<div align="center">

# 🌤️ WeatherNow

### Application mobile de consultation météorologique

![NativeScript](https://img.shields.io/badge/NativeScript-3655FF?style=for-the-badge&logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)

**Projet final · INF1083 Développement d'applications · Automne 2026**

Nabil Hafsi · 300151732 · Collège Boréal

[Résumé](#résumé) · [Objectifs](#objectifs) · [Fonctionnalités](#fonctionnalités) · [Architecture](#architecture) · [Installation](#installation) · [Réalisation](#réalisation) · [Bilan](#bilan)

</div>

---

## Résumé

WeatherNow est une application mobile développée avec **NativeScript** et **Angular**. Elle affiche la météo actuelle de Toronto et permet de rechercher les conditions d'une autre ville à partir du service **Open-Meteo**.

## Objectifs

1. Concevoir une application mobile de trois écrans avec navigation par onglets.
2. Consommer une API REST avec `HttpClient`.
3. Enchaîner des requêtes asynchrones avec **RxJS**.
4. Séparer l'accès aux données de la présentation.

## Fonctionnalités

| Écran | Rôle | Données |
|:------|:-----|:--------|
| 🏠 **Home** | Présentation et météo de Toronto | En temps réel |
| 📅 **Browse** | Prévisions sur trois jours | Exemple |
| 🔍 **Search** | Température, vent et humidité d'une ville | En temps réel |

## Architecture

```mermaid
flowchart LR
    H[Home] --> W[WeatherService]
    S[Search] --> W
    W --> G[API de géocodage]
    W --> M[API de prévisions]
    B[Browse] --> E[Données d'exemple]
```

## Installation

> **Prérequis :** Node.js, JDK, Android Studio, CLI NativeScript et un émulateur Android.

```powershell
cd WeatherNow
npm install
ns run android
```

## Réalisation

### Phase 1 : initialisation

<table>
<tr><td align="center" width="55%"><img src="images/01-structure-projet.png" width="420" alt="Structure du dossier"></td><td><b>Figure 1. Structure du dossier</b><br><br>Préparation du dossier étudiant avec PowerShell : répertoire images et fichier README.md.</td></tr>
<tr><td align="center" width="55%"><img src="images/02-creation-projet.png" width="420" alt="Création du projet"></td><td><b>Figure 2. Création du projet</b><br><br>Confirmation de la création du projet WeatherNow par la CLI NativeScript.</td></tr>
<tr><td align="center" width="55%"><img src="images/03-structure-application.png" width="420" alt="Organisation du code"></td><td><b>Figure 3. Organisation du code</b><br><br>Contenu de src/app : les écrans home, browse et search, ainsi que le dossier shared.</td></tr>
<tr><td align="center" width="55%"><img src="images/04-application-initiale.png" width="260" alt="Application initiale"></td><td><b>Figure 4. Application initiale</b><br><br>Premier lancement du modèle à onglets, avant toute personnalisation.</td></tr>
</table>

### Phase 2 : écran d'accueil

<table>
<tr><td align="center" width="55%"><img src="images/05-page-accueil.png" width="260" alt="Première page d'accueil"></td><td><b>Figure 5. Première page d'accueil</b><br><br>Ajout du titre, du slogan et d'une brève présentation.</td></tr>
<tr><td align="center" width="55%"><img src="images/06-page-accueil-amelioree.png" width="260" alt="Amélioration visuelle"></td><td><b>Figure 6. Amélioration visuelle</b><br><br>Icône, hiérarchie des couleurs et liste des fonctionnalités.</td></tr>
<tr><td align="center" width="55%"><img src="images/07-page-accueil-amelioree.png" width="260" alt="Carte météo"></td><td><b>Figure 7. Carte météo</b><br><br>Maquette d'une carte pour Toronto avec des valeurs fixes.</td></tr>
<tr><td align="center" width="55%"><img src="images/11-accueil-temps-reel.png" width="260" alt="Météo en temps réel"></td><td><b>Figure 8. Météo en temps réel</b><br><br>La carte est alimentée par Open-Meteo à l'ouverture de l'application.</td></tr>
</table>

### Phase 3 : recherche et prévisions

<table>
<tr><td align="center" width="55%"><img src="images/08-page-recherche.png" width="260" alt="Maquette de recherche"></td><td><b>Figure 9. Maquette de recherche</b><br><br>Champ de saisie, bouton et exemple de résultat.</td></tr>
<tr><td align="center" width="55%"><img src="images/09-page-previsions.png" width="260" alt="Prévisions"></td><td><b>Figure 10. Prévisions</b><br><br>Trois cartes journalières construites avec des données d'exemple.</td></tr>
<tr><td align="center" width="55%"><img src="images/10-recherche-meteo.png" width="260" alt="Recherche en temps réel"></td><td><b>Figure 11. Recherche en temps réel</b><br><br>Résultat réel pour Alger : température, vitesse du vent et humidité.</td></tr>
</table>

## Bilan

### Difficultés et solutions

| Difficulté | Solution |
|:-----------|:---------|
| Erreur `NG6008` sur un composant déclaré dans un module | `standalone: false` |
| Service `weather.service` introuvable | Création dans `shared/` |
| Affichage bloqué sur « Chargement... » | `ChangeDetectorRef.detectChanges()` |

### Perspectives

- Brancher l'écran Browse sur les prévisions réelles.
- Utiliser la géolocalisation de l'appareil.
- Enregistrer des villes favorites.

### Conclusion

Ce projet a permis de mettre en pratique le développement mobile, la consommation d'une API REST et la gestion de l'asynchronisme.

## Références

- [NativeScript](https://docs.nativescript.org)
- [Angular](https://angular.dev)
- [RxJS](https://rxjs.dev)
- [Open-Meteo](https://open-meteo.com/en/docs)
