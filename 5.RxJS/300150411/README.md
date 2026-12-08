# Application de recherche par capitale

**Étudiant :** Bourhane Kessouri — **Numéro :** 300150411
**Cours :** INF1083 — **Technologies :** NativeScript, Angular et RxJS

## Fonction

L’application permet de rechercher les pays associés à une capitale. Elle affiche le nom du pays, sa capitale, sa région et sa population. Un pays peut être ajouté aux favoris; les favoris sont conservés sur l’appareil.

## Lancer sur Android

Prérequis : Node.js, Java JDK 17, Android SDK et NativeScript CLI, avec un émulateur Android démarré ou un appareil connecté.

À partir de la racine du dépôt :

```powershell
cd 5.RxJS/300150411/B300150411
npm.cmd ci
ns.cmd run android
```

Pour seulement compiler :

```powershell
ns.cmd build android
```

## Recherche et RxJS

Le service interroge l’API publique `https://countries.nexperts.nl/capital/{capitale}`. Saisissez au moins trois lettres, par exemple **Paris**, puis touchez **Rechercher**. Une connexion Internet est nécessaire. Aucune clé API n’est requise.

`HttpClient` fournit un `Observable`; `map()` convertit les réponses en objets `Country`, `catchError()` transmet les erreurs au composant et `subscribe()` affiche les résultats ou un message explicatif.

## Structure

- `B300150411/src/app/shared/country.ts` : modèle d’un pays.
- `B300150411/src/app/shared/apicall.service.ts` : requête HTTP et transformation RxJS.
- `B300150411/src/app/search/` : recherche par capitale.
- `B300150411/src/app/shared/favorites.service.ts` : favoris enregistrés sur l’appareil.

## Vérification

Les commandes ci-dessus permettent d’installer les dépendances et de démarrer ou compiler l’application. Ajouter ici des captures seulement après avoir exécuté l’application et effectué une recherche sur Android.
