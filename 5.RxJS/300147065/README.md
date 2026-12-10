# 5.RxJS — Recherche de capitale

**Nom :** Ahmed Islam Belkacemi  
**Numéro étudiant :** 300147065  
**Cours :** INF1083 — Développement d'applications

## Objectif

Ce travail pratique consiste à utiliser **RxJS avec NativeScript et Angular** afin d'effectuer une requête HTTP vers une API externe.

L'application permet de saisir le nom d'une capitale et d'afficher le pays correspondant.

## Technologies utilisées

- NativeScript
- Angular
- TypeScript
- RxJS
- HttpClient
- Observable
- Android Emulator

## Modèle de données

Le fichier `country.ts` contient le modèle utilisé pour représenter un pays :

```typescript
export class Country {
    id: number;
    name: string;
    capital: string;
}
```

## Service API

Le service `ApicallService` utilise `HttpClient` pour envoyer une requête vers l'API :

```text
https://countries.nexperts.nl/capital/<nom>
```

La méthode principale retourne :

```typescript
Observable<Country[]>
```

Les données reçues sont transformées avec `map()`.

Les erreurs sont gérées avec `catchError()` et `throwError()`.

## Recherche

L'utilisateur saisit une capitale dans un champ `TextField`.

La liaison avec Angular est réalisée avec :

```html
[(ngModel)]="name"
```

Le bouton **Search** déclenche la méthode :

```typescript
searchCapital()
```

Le résultat de l'Observable est ensuite récupéré avec :

```typescript
subscribe()
```

Les données reçues sont placées dans :

```typescript
this.countries = data
```

Puis l'interface est actualisée avec :

```typescript
this.changeDetector.detectChanges()
```

## Affichage des résultats

Les résultats sont affichés dans un `ListView`.

Lors du test avec :

```text
Paris
```

l'application retourne :

```text
France
Paris
```

La console affiche également :

```text
[{ id: 0, name: "France", capital: "Paris" }]
```

## Capture d'écran

![Application RxJS et résultat](images/01-application-resultats.png)

## Résultat

Le TP fonctionne correctement.

L'application permet de :

- saisir une capitale ;
- envoyer une requête HTTP ;
- recevoir les données avec un `Observable` RxJS ;
- transformer les données avec `map()` ;
- gérer les erreurs avec `catchError()` ;
- récupérer le résultat avec `subscribe()` ;
- afficher dynamiquement le pays et sa capitale dans le `ListView`.