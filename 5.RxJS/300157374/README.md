# Labo 5 — Trouver un pays à partir de sa capitale

| Information | Détail |
|---|---|
| Étudiant | Yanis Nai Idir |
| Matricule | 300157374 |
| Cours | INF1083 — Développement d’applications |
| Projet | [`b300157374`](./b300157374) |
| Technologies | NativeScript, Angular, RxJS et TypeScript |

## Objectif du laboratoire

Le but est de créer une application Android qui permet de rechercher un pays en saisissant le nom de sa capitale. Dans l’onglet **Search**, l’utilisateur entre une ville, lance la recherche et consulte le pays correspondant.

Le champ de saisie utilise `ngModel`. Un service Angular envoie la requête HTTP et les opérateurs RxJS transforment la réponse avant son affichage.

## Exemple de résultat

En recherchant **Paris**, l’application doit afficher **France** comme pays et **Paris** comme capitale. La console permet de consulter les données reçues par le composant.

<table>
  <tr>
    <th>Application sur l’émulateur</th>
    <th>Sortie de la console</th>
  </tr>
  <tr>
    <td><img src="images/1.png" alt="Illustration de la recherche Paris et du résultat France" width="300"></td>
    <td><img src="images/2.png" alt="Illustration du résultat de la recherche dans la console" width="420"></td>
  </tr>
</table>

Exemple de sortie attendue.

```text
[ { id: 0, name: "France", capital: "Paris" } ]
```

## Fonctionnement de la recherche

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant C as Composant Search
    participant S as Service Angular
    participant A as API des pays

    U->>C: Saisit Paris et touche Search
    C->>S: Appelle le service et s’abonne
    S->>A: GET /capital/Paris
    A-->>S: Réponse JSON
    S-->>C: Données converties en objets Country
    C-->>U: Affiche France et Paris
```

Le service renvoie un `Observable`. La requête HTTP est déclenchée lorsque le composant s’y abonne avec `subscribe()`.

## Fichiers du projet

| Fichier | Utilité |
|---|---|
| [`app.module.ts`](./b300157374/src/app/app.module.ts) | Active le module HTTP de NativeScript. |
| [`shared/country.ts`](./b300157374/src/app/shared/country.ts) | Définit les propriétés d’un pays. |
| [`shared/apicall.service.ts`](./b300157374/src/app/shared/apicall.service.ts) | Envoie les requêtes à l’API et adapte les réponses. |
| [`search/search.module.ts`](./b300157374/src/app/search/search.module.ts) | Importe le module nécessaire à `ngModel`. |
| [`search/search.component.ts`](./b300157374/src/app/search/search.component.ts) | Lance la recherche et gère les résultats ou le message d’erreur. |
| [`search/search.component.html`](./b300157374/src/app/search/search.component.html) | Contient le champ, le bouton et la liste de résultats. |

## Réalisation du laboratoire

### 1. Créer le projet NativeScript

```bash
ns create b300157374 --template @nativescript/template-tab-navigation-ng
cd b300157374
```

Si le modèle utilisé ne contient pas de fichier `angular.json`, les fichiers `country.ts` et `apicall.service.ts` peuvent être créés manuellement dans `src/app/shared/`.

### 2. Définir le modèle `Country`

Le modèle regroupe les données utilisées par l’application après chaque recherche.

```typescript
export class Country {
  id!: number
  name!: string
  capital!: string
}
```

### 3. Interroger l’API depuis le service

Le service envoie une requête à `https://countries.nexperts.nl/capital/{nom}`. Il récupère `name.common` pour le nom du pays et le premier élément de `capital` pour la capitale.

```typescript
searchCountryByName(name: string): Observable<Country[]> {
  const capital = encodeURIComponent(name.trim())
  const url = `https://countries.nexperts.nl/capital/${capital}`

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

### 4. Ajouter les modules nécessaires

Dans `app.module.ts`, importer `NativeScriptHttpClientModule` pour rendre `HttpClient` disponible.

```typescript
imports: [NativeScriptModule, NativeScriptHttpClientModule, AppRoutingModule],
```

Dans `search.module.ts`, importer `NativeScriptFormsModule` pour utiliser `ngModel` sur le champ de recherche.

```typescript
imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
```

### 5. Mettre à jour le composant de recherche

Lorsque le service renvoie une réponse, le composant actualise la liste et écrit les données dans la console. Si la requête échoue, il efface les anciens résultats et affiche un message.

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

### 6. Construire l’interface de recherche

`[(ngModel)]` relie le texte saisi à la propriété `name`. Le bouton appelle `searchCapital()` au toucher, puis le `ListView` présente les résultats.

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

## Concepts RxJS utilisés

| Concept | Rôle dans l’application |
|---|---|
| `Observable<Country[]>` | Représente la réponse asynchrone du service. |
| `pipe()` | Enchaîne les opérateurs appliqués à la réponse. |
| `map()` | Convertit les données JSON en objets `Country`. |
| `catchError()` | Intercepte l’échec de la requête. |
| `throwError()` | Transmet un message d’erreur au composant. |
| `subscribe()` | Déclenche la requête et reçoit le résultat ou l’erreur. |

## Lancer et vérifier l’application

Depuis le dossier qui contient `b300157374`, installer les dépendances et démarrer le projet. Un émulateur Android doit être ouvert ou un appareil Android doit être connecté.

```bash
cd b300157374
npm install
ns run android
```

1. Ouvrir l’onglet **Search**.
2. Saisir `Paris` et toucher **Search**.
3. Vérifier que **France** et **Paris** apparaissent dans la liste.
4. Comparer le résultat affiché avec les données de la console.
5. Saisir une capitale inexistante pour vérifier le traitement d’une recherche qui échoue.

## Bilan

Le service gère l’appel HTTP et la conversion du JSON. Le composant s’abonne au résultat pour actualiser l’écran. Cette organisation permet de modifier la présentation de l’application indépendamment du traitement de la réponse de l’API.
