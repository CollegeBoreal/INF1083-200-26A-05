# BiblioPoche — Projet mobile INF1083

**Étudiante :** Malika Haddadi  
**Matricule :** 300156967  
**Application :** BiblioPoche

BiblioPoche permet d’explorer un catalogue de livres, de chercher un titre ou un auteur et de conserver une liste de lecture sur l’appareil.

| Onglet | Fonction |
|---|---|
| Découvrir | Affiche des livres associés aux thèmes Mystère, Fantastique et Histoire. |
| Recherche | Interroge le catalogue à partir du texte saisi et permet d’ajouter un résultat à la liste. |
| Ma liste | Affiche les livres enregistrés et permet de les retirer. |

## Choix techniques

- Modèle NativeScript Angular `@nativescript/template-blank-ng`.
- Navigation avec `TabView`. Aucun plug-in tiers supplémentaire.
- Angular `HttpClient` consulte [Open Library Search API](https://openlibrary.org/dev/docs/api/search), via `/search.json`.
- NativeScript `ApplicationSettings` conserve la liste après fermeture de l’application.
- RxJS impose un délai maximal à la requête. L’interface signale un catalogue indisponible ou une recherche sans résultat.

## Lancer l’application

Depuis le dossier de remise, avec NativeScript CLI et le SDK Android configurés :

```powershell
cd bibliopoche
npm ci
ns run android
```

## Vérification sur Android

| Capture à prendre | Vérification |
|---|---|
| `01-decouvrir.png` | Sélectionner Fantastique et vérifier que des titres apparaissent. |
| `02-recherche.png` | Rechercher `Tolkien` et vérifier que les résultats affichent le titre et l’auteur. |
| `03-ma-liste.png` | Ajouter un livre, relancer l’application et vérifier que le titre est toujours présent dans Ma liste. |

Les maquettes, lorsqu’elles sont jointes, illustrent les trois écrans. La validation de ces étapes nécessite l’exécution sur un appareil Android.

## Maquettes des trois onglets

Les images ci-dessous présentent le parcours prévu avec des données illustratives.

| Découvrir | Recherche | Ma liste |
|---|---|---|
| ![Maquette de Découvrir](images/maquette-01-decouvrir.png) | ![Maquette de Recherche](images/maquette-02-recherche.png) | ![Maquette de Ma liste](images/maquette-03-ma-liste.png) |

## Vérifications réalisées

La vérification Angular et la génération du bundle Webpack pour Android ont réussi. Le résultat est consigné dans le [relevé de compilation](images/verification-compilation.txt). Les essais HTTP depuis le poste de préparation ont expiré. Le chargement des données et la persistance de la liste restent à vérifier sur Android.

L’APK de débogage a aussi été généré avec Gradle. Son identifiant et sa signature sont consignés dans le même relevé.
