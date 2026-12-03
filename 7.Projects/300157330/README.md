# 🎨 Galerie Boréale

- **Cours** · INF1083 — Développement d’applications
- **Numéro étudiant** · 300157330
- **Projet** · `b300157330`

## Présentation

Galerie Boréale est une application mobile Android qui permet de découvrir les œuvres du Cleveland Museum of Art, de faire une recherche par mot-clé et de conserver ses œuvres préférées sur le téléphone. L’interface utilise une palette prune et or, des emojis et un fondu à l’apparition des images.

## Les trois onglets

### 🖼️ Découvrir

L’onglet présente une sélection d’œuvres liées aux paysages, avec leurs images, leurs titres et leurs artistes.

![Sélection d’œuvres dans l’onglet Découvrir](images/decouvrir.png)

### 🔎 Rechercher

On peut saisir un mot-clé, par exemple **Monet**, pour afficher les œuvres correspondantes et les ajouter aux favoris.

![Résultats de la recherche Monet](images/rechercher.png)

### ⭐ Favoris

Cet onglet affiche les œuvres enregistrées. On peut les retirer de la liste. Les favoris sont conservés après la fermeture de l’application.

![The Red Kerchief dans l’onglet Favoris](images/favoris.png)

## Technologies et source des données

- **Modèle** · `@nativescript/template-tab-navigation-ng`, avec trois onglets.
- **Intégrations du modèle** · `@nativescript/angular` et `@nativescript/theme`. Aucun plugin supplémentaire n’a été ajouté.
- **API** · Le service Angular utilise `HttpClient` et RxJS pour interroger l’API Open Access du Cleveland Museum of Art. La requête sélectionne les œuvres avec une image disponible sous licence CC0.
- **Stockage local** · `ApplicationSettings` de NativeScript conserve les favoris sur le téléphone.

[Documentation de l’API du Cleveland Museum of Art](https://openaccess-api.clevelandart.org/)

## Lancer l’application sur Android

Avec le SDK Android configuré et l’émulateur démarré, ouvre PowerShell dans le dossier `b300157330`, puis exécute :

```powershell
npm.cmd install
ns.cmd run android
```