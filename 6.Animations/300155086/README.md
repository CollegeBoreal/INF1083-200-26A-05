
# 🪐 Orbit Explorer — Beyond the Earth

**Tarek Akli · 300155086**  
**Collège Boréal · INF1083 · Atelier 6 — Animations**

Orbit Explorer est une application mobile réalisée avec NativeScript et Angular permettant de découvrir le système solaire à travers des animations interactives, une simulation de décollage et des illustrations générées par intelligence artificielle.

L'application présente les huit planètes du système solaire ainsi que Pluton, une planète naine. Son identité visuelle associe le bleu nuit (`#050816`), le noir (`#09090F`) et le violet (`#7C3AED`).

## Écrans et navigation

| Écran | Contenu |
| --- | --- |
| 🏠 **Home** | Présentation du projet et animation du bouton **Launch Mission**. |
| 🚀 **Mission** | Simulation interactive du décollage d'une fusée avec compte à rebours et propulsion. |
| 🔎 **Explore** | Recherche des neuf astres et consultation de leurs fiches détaillées. |
| 🪐 **Planets** | Présentation des planètes et de Pluton avec leurs caractéristiques astronomiques. |
| ℹ️ **About** | Présentation du projet, de l'auteur et des technologies utilisées. |

Le menu latéral personnalisé donne accès aux cinq écrans et met en évidence la section active.

## Animations

### Animation déclarative — SCSS

À l'ouverture de l'accueil, le bouton **Launch Mission** passe progressivement de l'indigo au violet en deux secondes grâce à `@keyframes`. Il conserve sa couleur finale.

Cette animation est définie dans le fichier `home.component.scss`.

### Animation impérative — TypeScript

Le bouton **Launch Rocket** déclenche une simulation de décollage réalisée avec la méthode `View.animate()` dans le fichier `browse.component.ts`.

La simulation comprend un compte à rebours, l'allumage des moteurs, les pulsations des flammes, les vibrations de la fusée et son décollage progressif.

| Propriété | Fonction |
| --- | --- |
| `opacity` | Apparition des flammes et disparition de la fusée. |
| `translate` | Vibrations et déplacement vertical de la fusée. |
| `scale` | Agrandissement des flammes et éloignement de la fusée. |
| `rotate` | Inclinaison de la fusée pendant le vol. |
| `duration` | Contrôle de la durée des animations. |
| `async / await` | Exécution séquentielle des animations. |
| `Promise.all()` | Exécution simultanée des animations. |
| `ChangeDetectorRef` | Actualisation des informations affichées. |

## Captures d'écran

### 🏠 1. Home — Accueil

La page d'accueil présente une illustration de Saturne et les statistiques du système solaire. Le bouton animé **Launch Mission** permet d'accéder directement à la page Mission.

![Page Home](./images/01-home.png)

### 🚀 2. Mission — Préparation du décollage

L'interface présente une fusée prête au décollage, un arrière-plan spatial et des indicateurs de mission.

La fusée, les flammes et l'arrière-plan sont des ressources graphiques indépendantes permettant de réaliser les différentes animations.

![Préparation du décollage](./images/02-mission.png)

### ⏱️ 3. Countdown — Compte à rebours

Un compte à rebours de trois secondes se déclenche lorsque l'utilisateur appuie sur **Launch Rocket**.

Cette étape prépare le lancement de la fusée avant l'allumage des moteurs.

![Compte à rebours](./images/03-countdown.png)

### 🔥 4. Launch — Décollage

Les moteurs s'allument, les flammes pulsent et la fusée commence à vibrer avant de décoller progressivement.

Les animations de déplacement, de rotation et de changement de taille permettent de simuler son départ vers l'espace.

![Décollage de la fusée](./images/04-launch.png)

### ✨ 5. In Space — Mission terminée

À la fin du décollage, la fusée disparaît et le message **IN SPACE** apparaît au centre de l'écran.

L'altitude simulée atteint 100 km et le bouton **Launch Again** permet de recommencer la mission.

![Mission terminée](./images/05-in-space.png)

### 🌌 6. Explore — Exploration

La page Explore affiche les huit planètes du système solaire ainsi que Pluton.

Chaque carte contient une illustration générée par IA, le nom de l'astre et sa catégorie.

![Page Explore](./images/06-explore.png)

### 🔍 7. Search — Recherche interactive

Le champ de recherche permet de filtrer les astres en temps réel, sans distinction entre les majuscules et les minuscules.

Le nombre de résultats est automatiquement actualisé selon la recherche effectuée.

![Recherche interactive](./images/07-search.png)

### 📋 8. Planet Details — Fiche détaillée

La sélection d'une planète ouvre une fiche individuelle contenant son illustration, sa description, son diamètre et sa période orbitale.

Le bouton **Back to Explore** permet de revenir à la liste des astres.

![Fiche détaillée](./images/08-details.png)

### 🪐 9. Planets — Système solaire

Cette page présente les neuf astres sous forme de cartes détaillées.

Chaque carte contient des informations astronomiques et une illustration permettant de découvrir les particularités de chaque planète.

![Page Planets](./images/09-planets.png)

### ℹ️ 10. About — À propos

Cette page présente l'objectif de l'application, les informations du développeur et les technologies utilisées pour réaliser le laboratoire.

![Page About](./images/10-about.png)

### ☰ 11. Menu latéral

Le menu latéral utilise le composant `RadSideDrawer` pour naviguer entre les cinq pages de l'application.

Son design personnalisé conserve les couleurs et l'identité visuelle d'Orbit Explorer.

![Menu latéral](./images/11-menu.png)

## Design et identité visuelle

L'application adopte un style spatial cinématographique avec un thème sombre, des cartes arrondies, des illustrations immersives et un menu minimaliste.

| Couleur | Code | Utilisation |
| --- | --- | --- |
| Bleu nuit | `#050816` | Arrière-plan de l'accueil |
| Noir | `#09090F` | Arrière-plan des pages |
| Gris sombre | `#181824` | Cartes et sections |
| Violet | `#7C3AED` | Boutons |
| Violet clair | `#A78BFA` | Titres, icônes et accents |
| Blanc | `#FFFFFF` | Texte principal |

Les images sont des illustrations artistiques générées par intelligence artificielle et non des photographies astronomiques. Elles sont stockées localement afin de permettre leur affichage sans connexion Internet.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| **NativeScript** | Développement de l'application mobile. |
| **Angular** | Gestion des composants et de la navigation. |
| **TypeScript** | Logique, événements et animations impératives. |
| **HTML** | Structure des interfaces. |
| **SCSS** | Design et animations déclaratives. |
| **RadSideDrawer** | Navigation latérale. |
| **Font Awesome** | Icônes de navigation. |
| **Intelligence artificielle** | Création des ressources graphiques. |
| **Android Emulator** | Exécution et tests de l'application. |
| **Git et GitHub** | Gestion des versions et publication du projet. |

## Structure du projet

| Dossier ou fichier | Contenu |
| --- | --- |
| `b300155086/` | Application NativeScript Angular |
| `src/app/home/` | Accueil et animation déclarative |
| `src/app/browse/` | Simulation du décollage |
| `src/app/search/` | Recherche et fiches interactives |
| `src/app/featured/` | Présentation des planètes |
| `src/app/settings/` | Informations sur le projet |
| `src/assets/images/` | Illustration de l'accueil |
| `src/assets/planets/` | Illustrations des neuf astres |
| `src/assets/mission/` | Fusée, flammes et arrière-plan |
| `images/` | Captures d'écran du laboratoire |
| `README.md` | Documentation du projet |

## Lancer sur Android

**Prérequis** · Node.js, NativeScript CLI, Android SDK et un émulateur Android configuré.

Depuis le dossier contenant ce README, exécuter les commandes suivantes :

```powershell
cd b300155086
npm install
ns run android
```

Pour observer l'animation déclarative, regarder le bouton **Launch Mission** au démarrage de l'application.

Pour tester l'animation impérative, accéder à la page **Mission**, puis appuyer sur **Launch Rocket**.

## Tests fonctionnels

- Animation déclarative du bouton Launch Mission.
- Navigation entre les cinq écrans.
- Compte à rebours dynamique.
- Allumage et pulsation des flammes.
- Animation du décollage de la fusée.
- Affichage du message IN SPACE.
- Relancement de la mission.
- Recherche interactive des neuf astres.
- Consultation des fiches détaillées.
- Affichage des illustrations locales.

## Conclusion

Ce laboratoire m'a permis de comprendre et de mettre en pratique les animations déclaratives et impératives avec NativeScript.

J'ai également développé mes compétences en Angular, TypeScript, navigation mobile, gestion des événements et conception d'interfaces interactives.

---

**Tarek Akli · 300155086**  
**Collège Boréal · INF1083 · 2026**
