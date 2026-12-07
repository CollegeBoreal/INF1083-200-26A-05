# Labo 5 — Recherche de pays par capitale avec RxJS

| Information | Détail |
|---|---|
| Étudiante | Malika Haddadi |
| Matricule | 300156967 |
| Cours | INF1083 — Développement d’applications |
| Projet | [`b300156967`](./b300156967) |
| Technologies | NativeScript, Angular, RxJS et TypeScript |

## Objectif

Développer une application Android qui affiche le pays associé à une capitale saisie par l’utilisateur. L’onglet **Search** contient un champ de saisie, un bouton de recherche et une liste de résultats.

Le champ est relié au composant avec `ngModel`. À chaque recherche, le composant passe par un service Angular qui utilise `HttpClient` pour interroger une API et RxJS pour transformer la réponse.

## Exemple de recherche

Pour une recherche sur `Paris`, l’application doit afficher **France** comme nom du pays et **Paris** comme capitale. Le composant écrit aussi les données reçues dans la console.

<table>
  <tr>
    <th>Résultat dans l’application</th>
    <th>Résultat dans la console</th>
  </tr>
  <tr>
    <td><img src="images/a1.png" alt="Exemple de recherche de Paris dans l’application" width="300"></td>
    <td><img src="images/a2.png" alt="Exemple de résultat dans la console" width="420"></td>
  </tr>
</table>

Exemple de données renvoyées après transformation.

```text
[ { id: 0, name: "France", capital: "Paris" } ]
```

## Déroulement d’une recherche

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant C as Composant Search
    participant S as Service API
    participant A as API des pays

    U->>C: Saisit Paris et touche Search
    C->>S: Demande un Observable et s’y abonne
    S->>A: GET /capital/Paris
    A-->>S: Réponse JSON
    S-->>C: Liste de Country après transformation
    C-->>U: Affiche France et Paris
```

`HttpClient` renvoie un Observable. La requête HTTP est envoyée lorsque le composant s’abonne à ce flux avec `subscribe()`.

## Organisation du projet

| Fichier | Responsabilité |
|---|---|
| [`app.module.ts`](./b300156967/src/app/app.module.ts) | Ajoute le module HTTP de NativeScript. |
| [`shared/country.ts`](./b300156967/src/app/shared/country.ts) | Définit les données utilisées pour chaque pays. |
| [`shared/apicall.service.ts`](./b300156967/src/app/shared/apicall.service.ts) | Interroge l’API et adapte la réponse au modèle `Country`. |
| [`search/search.module.ts`](./b300156967/src/app/search/search.module.ts) | Rend `ngModel` disponible dans l’onglet de recherche. |
| [`search/search.component.ts`](./b300156967/src/app/search/search.component.ts) | Lance la recherche et met à jour les résultats ou le message d’erreur. |
| [`search/search.component.html`](./b300156967/src/app/search/search.component.html) | Définit le champ, le bouton, la liste et le message d’erreur. |

## Réalisation

### 1. Initialiser l’application

Créer le projet à partir du modèle NativeScript Angular avec navigation par onglets.

```bash
ns create b300156967 --template @nativescript/template-tab-navigation-ng
cd b300156967
```

Si le modèle utilisé ne contient pas de fichier `angular.json`, les fichiers du modèle et du service peuvent être ajoutés manuellement dans `src/app/shared/`.

### 2. Définir le modèle de données

Le modèle `Country` contient les trois informations nécessaires à l’affichage.

```typescript
export class Country {
  id!: number
  name!: string
  capital!: string
}
```

### 3. Transformer la réponse de l’API

Le service appelle `https://countries.nexperts.nl/capital/{nom}`. La réponse fournit le nom du pays dans `name.common` et ses capitales dans un tableau. L’opérateur `map()` convertit chaque entrée en objet `Country`.

```typescript
searchCountryByName(name: string): Observable<Country[]> {
  const url = 'https://countries.nexperts.nl/capital/' + encodeURIComponent(name.trim())

  return this.httpClient.get<{ name: { common: string }; capital?: string[] }[]>(url).pipe(
    map(data =>
      data.map((country, index) => ({
        id: index,
        name: country.name.common,
        capital: country.capital?.[0] ?? '',
      })),
    ),
    catchError(() => throwError(() => 'Recherche impossible pour cette capitale.')),
  )
}
```

Le message d’erreur peut s’afficher si la capitale est introuvable ou si la requête échoue pour une autre raison, par exemple une coupure de réseau.

### 4. Activer les modules Angular et NativeScript

Dans `app.module.ts`, ajouter `NativeScriptHttpClientModule` pour que le service puisse utiliser `HttpClient`.

```typescript
imports: [NativeScriptModule, NativeScriptHttpClientModule, AppRoutingModule],
```

Dans `search.module.ts`, ajouter `NativeScriptFormsModule` pour utiliser `ngModel` dans le champ de recherche.

```typescript
imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
```

### 5. Traiter les résultats dans le composant

Le composant efface le message précédent au lancement d’une recherche. En cas de succès, il actualise la liste et écrit le résultat dans la console. En cas d’échec, il vide la liste et affiche le message reçu du service.

```typescript
searchCapital(): void {
  this.message = ''

  this.apiService.searchCountryByName(this.name).subscribe({
    next: (countries: Country[]) => {
      this.countries = countries
      console.log(countries)
    },
    error: (message: string) => {
      this.countries = []
      this.message = message
      console.log(message)
    },
  })
}
```

### 6. Relier l’interface au composant

Le champ met à jour la propriété `name` avec `[(ngModel)]`. Un toucher sur **Search** déclenche `searchCapital()`. Le `ListView` affiche les objets de la collection `countries`.

```html
<StackLayout class="form">
  <TextField class="input" hint="Capitale" [(ngModel)]="name"></TextField>
  <Button text="Search" class="btn btn-primary" (tap)="searchCapital()"></Button>

  <Label *ngIf="message" [text]="message" class="text-danger"></Label>

  <ListView [items]="countries" height="650">
    <ng-template let-item="item">
      <StackLayout>
        <Label [text]="item.name"></Label>
        <Label [text]="item.capital"></Label>
      </StackLayout>
    </ng-template>
  </ListView>
</StackLayout>
```

## Opérateurs RxJS utilisés

| Élément | Fonction dans le laboratoire |
|---|---|
| `Observable<Country[]>` | Représente le résultat asynchrone d’une recherche. |
| `pipe()` | Enchaîne la transformation des données et le traitement des erreurs. |
| `map()` | Convertit la réponse JSON en une liste de pays. |
| `catchError()` | Intercepte une erreur de la requête HTTP. |
| `throwError()` | Transmet un message d’erreur au composant par le flux. |
| `subscribe()` | Déclenche la requête et traite les données ou l’erreur. |

## Exécution sur Android

Depuis le dossier qui contient le projet, installer les dépendances et lancer l’application. NativeScript CLI et le SDK Android doivent être configurés, avec un émulateur démarré ou un appareil Android connecté.

```bash
cd b300156967
npm install
ns run android
```

Pour vérifier le fonctionnement, rechercher `Paris` et comparer l’affichage avec la sortie de la console. Essayer ensuite une capitale inexistante pour vérifier que l’application affiche le message d’erreur et retire les résultats précédents.

## Bilan

Ce laboratoire montre comment relier une saisie utilisateur à une requête HTTP et à un affichage dynamique. Le service prend en charge l’appel réseau et la transformation des données. Le composant utilise le résultat pour mettre à jour la liste ou afficher un message d’erreur.
