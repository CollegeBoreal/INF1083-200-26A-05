# INF1083 — Laboratoire 5 : RxJS (Observables et appels HTTP)

**Étudiante :** Alexia Kabore
**Matricule :** 300155109
**Programme :** Technique de systèmes informatiques
**Cours :** INF1083 — Développement d'applications

---

## Objectif

Ce laboratoire consiste à utiliser **RxJS** dans une application NativeScript + Angular pour :

- appeler une API REST avec `HttpClient` et récupérer un **Observable** ;
- transformer la réponse avec les opérateurs RxJS (`map`, `catchError`) ;
- lier un champ de saisie (`ngModel`) à un bouton de recherche ;
- afficher les résultats dans une `ListView`.

Le projet créé est :

```text
b300155109
```

API utilisée : `https://countries.nexperts.nl/capital/<nom du pays>`

---

## Environnement

- NativeScript CLI 9.1.2
- Angular 22, TypeScript
- Java JDK 17 (Eclipse Temurin 17.0.21)
- Android SDK Platform 35, Build-Tools 35.0.0
- Gradle 8.14.3
- Émulateur Android (API 35, google_apis x86_64)

---

## Étapes réalisées

### 1. Création du projet

```bash
ns create b300155109 --template @nativescript/template-tab-navigation-ng --ci
cd b300155109
npm install
```

Le modèle à onglets (Home, Browse, Search) fournit la structure de base. J'ai utilisé l'onglet **Search**.

### 2. Modèle de données

Fichier `src/app/shared/country.ts` :

```ts
export class Country {
  id: number;
  name: string;
  capital: string;
}
```

### 3. Service HTTP avec Observable

Fichier `src/app/shared/apicall.service.ts` :

```ts
import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { Country } from './country'

@Injectable({
  providedIn: 'root',
})
export class ApicallService {
  constructor(private httpClient: HttpClient) {}

  searchCountryByName(name: string): Observable<Country[]> {
    return this.httpClient.get<any[]>('https://countries.nexperts.nl/capital/' + name).pipe(
      map((data: any[]) =>
        data.map(
          (c, i) =>
            ({
              id: i,
              name: c.name.common,
              capital: c.capital ? c.capital[0] : '',
            }) as Country,
        ),
      ),
      catchError((err) => {
        console.log('Erreur HTTP : ' + JSON.stringify(err))
        return throwError(() => 'Capital not found!')
      }),
    )
  }
}
```

- `HttpClient.get` retourne un **Observable** : rien n'est envoyé tant que personne ne s'abonne.
- `map` transforme la réponse JSON en objets `Country`.
- `catchError` intercepte l'erreur et renvoie un message lisible.

### 4. Activation de HttpClient

Dans `src/app/app.module.ts`, le module HTTP de NativeScript est ajouté :

```ts
import { NativeScriptHttpClientModule } from '@nativescript/angular';
// ...
imports: [NativeScriptModule, NativeScriptHttpClientModule, AppRoutingModule],
```

### 5. Composant de recherche

Fichier `src/app/search/search.component.ts` :

```ts
export class SearchComponent {
  name: string;
  countries: Array<Country> = [];

  constructor(private apiService: ApicallService) {}

  searchCapital() {
    this.apiService.searchCountryByName(this.name).subscribe({
      next: (res) => (this.countries = res),
      error: (err) => console.log(err),
    });
  }
}
```

Le `subscribe` déclenche la requête. Le tableau `countries` est mis à jour à la réception de la réponse.

### 6. Interface (ngModel + ListView)

Fichier `src/app/search/search.component.html` :

```xml
<ActionBar>
  <Label text="Search"></Label>
</ActionBar>

<StackLayout class="form">
  <TextField class="input" hint="Capital" [(ngModel)]="name"></TextField>

  <Button text="Search" class="btn btn-primary" (tap)="searchCapital()"></Button>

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

Le module `search.module.ts` importe `NativeScriptFormsModule` pour que `ngModel` fonctionne.

### 7. Vérification

```bash
npx tsc --noEmit -p tsconfig.json   # compilation sans erreur
ns run android --no-hmr             # lancement sur l'émulateur
```

---

## Captures d'écran

### Écran d'accueil (onglet Home)

![Accueil](images/01-accueil-liste.png)

### Écran de recherche

![Écran de recherche](images/02-ecran-recherche.png)

### Saisie d'une capitale puis clic sur Search

![Saisie](images/03-saisie-capitale.png)

---

## Résultat et limites constatées

- Le projet compile sans erreur et s'exécute sur l'émulateur Android. Le champ de saisie et le bouton fonctionnent.
- L'API répond correctement depuis le PC (HTTP 200 pour `Paris`).
- **Sur l'émulateur, la requête échoue** (`status 0`, « Capital not found! » dans les journaux). La cause identifiée est l'analyse HTTPS de l'antivirus Avast sur ce poste, qui remplace le certificat du site et que l'émulateur ne reconnaît pas. Je n'ai pas pu afficher la liste des résultats dans les captures.
- Le message d'erreur s'affiche bien dans la console, ce qui confirme que la gestion d'erreur de `catchError` fonctionne.

---

## Conclusion

Ce laboratoire m'a permis de comprendre le principe des **Observables** : la requête HTTP n'est envoyée qu'au moment du `subscribe`, et les opérateurs RxJS (`map`, `catchError`) permettent de transformer les données et de gérer les erreurs. La liaison `ngModel` et la `ListView` complètent l'interface de recherche.
