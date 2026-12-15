<div align="center">

<img src="images/banner.png" alt="Bannière Labo 5 RxJS" width="100%">

<br>

![NativeScript](https://img.shields.io/badge/NativeScript-9.1-3d5afe?style=for-the-badge&logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-dd0031?style=for-the-badge&logo=angular&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-7.8-b7178c?style=for-the-badge&logo=reactivex&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-API%2037-3ddc84?style=for-the-badge&logo=android&logoColor=white)
![Statut](https://img.shields.io/badge/Statut-Termin%C3%A9%20%E2%9C%94-2e7d32?style=for-the-badge)

### 🛰️ Labo 5 : accès à des données avec RxJS et HttpClient

| 👤 Étudiant | 🆔 ID | 📚 Cours | 🏫 Établissement | 🗓️ Session |
|:---:|:---:|:---:|:---:|:---:|
| **Walid Lahsaien** | **300156615** | INF1083 – Développement d'applications | Collège Boréal | Automne 2026 |

</div>

---

## 📑 Table des matières

| | Section |
|:---:|---|
| 🎯 | [Objectif](#-objectif) |
| 💡 | [Pourquoi RxJS ?](#-pourquoi-rxjs-) |
| 🧭 | [Vue d'ensemble](#-vue-densemble) |
| 🧰 | [Environnement](#-environnement) |
| 🗂️ | [Structure du projet](#️-structure-du-projet) |
| 🛠️ | [Étapes de réalisation](#️-étapes-de-réalisation) |
| 💻 | [Code final](#-code-final) |
| 📱 | [Résultats](#-résultats) |
| ⚠️ | [Différences avec le cours et difficultés](#️-différences-avec-le-cours-et-difficultés) |
| 🧠 | [Concepts à retenir](#-concepts-à-retenir) |
| ✅ | [Conclusion](#-conclusion) |

---

## 🎯 Objectif

> Construire une application **NativeScript + Angular** qui interroge une API REST avec **`HttpClient`** et **RxJS**, puis affiche les résultats dans un `ListView`.

| ✔ | Élément demandé |
|:---:|---|
| ✅ | Un modèle de données `Country` |
| ✅ | Un service `ApicallService` retournant un `Observable<Country[]>` |
| ✅ | `HttpClient` activé avec `NativeScriptHttpClientModule` |
| ✅ | Un champ de saisie lié avec `[(ngModel)]` (`NativeScriptFormsModule`) |
| ✅ | Un bouton **Search** (`(tap)`) qui appelle `subscribe` |
| ✅ | Les pays trouvés affichés dans un `ListView` |

---

## 💡 Pourquoi RxJS ?

**RxJS** permet de manipuler des **flux de données asynchrones** à l'aide d'**observables**. Une requête HTTP n'est pas instantanée : l'`Observable` représente la réponse « à venir », et `subscribe` permet de la recevoir quand elle arrive.

| Opérateur | Rôle dans ce labo |
|---|---|
| `pipe()` | Enchaîne des opérateurs sur le flux |
| `map()` | Transforme la réponse de l'API en objets `Country` |
| `catchError()` | Gère l'erreur et renvoie un message clair |
| `throwError()` | Émet l'erreur dans le flux |
| `subscribe()` | Démarre la requête et reçoit le résultat |

---

## 🧭 Vue d'ensemble

### Chemin des données

```mermaid
flowchart LR
    A["👤 Saisit une capitale<br/>[(ngModel)]"] --> B["🔘 Bouton Search<br/>(tap)"]
    B --> C["⚙️ searchCapital()"]
    C --> D["🛰️ ApicallService<br/>searchCountryByName()"]
    D --> E["🌐 HttpClient.get()"]
    E --> F["🔀 pipe(map, catchError)"]
    F --> G["📬 subscribe()"]
    G --> H["📋 countries"]
    H --> I["🧾 ListView"]
```

### Séquence d'une recherche

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant S as SearchComponent
    participant A as ApicallService
    participant H as HttpClient
    participant API as API pays
    U->>S: tape "Ottawa" puis tap sur Search
    S->>A: searchCountryByName("Ottawa")
    A->>H: get(url + "Ottawa")
    H->>API: requête HTTP
    API-->>H: JSON
    H-->>A: Observable
    A->>A: map → Country[]
    A-->>S: Observable<Country[]>
    S->>S: subscribe → countries = data
    S-->>U: ListView : Canada / Ottawa
```

---

## 🧰 Environnement

| 🔧 Outil | 📌 Détail |
|---|---|
| Système | Windows 11 + PowerShell |
| NativeScript CLI | 9.1.x |
| Gabarit | `@nativescript/template-tab-navigation-ng` |
| Angular | 22 (modules `NgModule`) |
| RxJS | 7.8 |
| Java | JDK 21 (Temurin) |
| Émulateur | `Medium_Phone_API_37.0` (Android) |
| Identifiant de l'app | `org.nativescript.b300156615` |

---

## 🗂️ Structure du projet

```text
5.RxJS/
└── 300156615/
    ├── README.md
    ├── images/                         ← captures d'écran
    └── b300156615/
        ├── nativescript.config.ts
        ├── package.json
        └── src/app/
            ├── app.module.ts           ← + NativeScriptHttpClientModule
            ├── shared/
            │   ├── country.ts          ← modèle de données
            │   └── apicall.service.ts  ← service RxJS (HttpClient)
            └── search/
                ├── search.module.ts    ← + NativeScriptFormsModule
                ├── search.component.ts
                └── search.component.html
```

---

## 🛠️ Étapes de réalisation

### 1️⃣ Créer le dossier et le projet

```powershell
cd C:\Users\lahsa\Documents\INF1083-200-26A-05
mkdir 5.RxJS\300156615\images
cd 5.RxJS\300156615
ns create b300156615 --template @nativescript/template-tab-navigation-ng
```

<div align="center">
<img src="images/rx1.png" alt="Création du projet" width="80%">
<br><sub>📸 Projet créé : modules <code>app.module.ts</code>, dossiers <code>search</code> et <code>shared</code></sub>
</div>

### 2️⃣ Créer le modèle `Country` et le service `ApicallService`

Dans `src/app/shared/` : `country.ts` et `apicall.service.ts` (voir [Code final](#-code-final)).

### 3️⃣ Activer `HttpClient` et les formulaires

- `app.module.ts` : ajout de `NativeScriptHttpClientModule` ;
- `search.module.ts` : ajout de `NativeScriptFormsModule` (nécessaire pour `[(ngModel)]`).

### 4️⃣ Modifier le composant Search

Injection de `ApicallService`, propriétés `name` et `countries`, méthode `searchCapital()` qui appelle `subscribe`.

### 5️⃣ Modifier le template Search

Remplacement du contenu par un `TextField`, un `Button` et un `ListView`.

### 6️⃣ Lancer l'application

```powershell
cd b300156615
ns run android
```

<div align="center">
<img src="images/rx2.png" alt="Compilation réussie" width="80%">
<br><sub>📸 <code>Project successfully built</code> et application installée sur l'émulateur</sub>
</div>

---

## 💻 Code final

<details open>
<summary><b>📄 shared/country.ts</b></summary>

```ts
export class Country {
  id!: number
  name!: string
  capital!: string
}
```
</details>

<details open>
<summary><b>📄 shared/apicall.service.ts</b></summary>

```ts
import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { Country } from './country'

// URL de l'API du cours (facile à changer ici si le service est indisponible)
const API_URL = 'https://countries.nexperts.nl/capital/'

@Injectable({
  providedIn: 'root',
})
export class ApicallService {
  constructor(private httpClient: HttpClient) {}

  searchCountryByName(name: string): Observable<Country[]> {
    return this.httpClient.get<any[]>(API_URL + encodeURIComponent(name)).pipe(
      map((data: any[]) =>
        data.map(
          (c, i) =>
            ({
              id: i,
              name: c.name.common,
              capital: c.capital ? c.capital[0] : '',
            }) as Country
        )
      ),
      catchError(() => {
        return throwError(() => 'Capital not found!')
      })
    )
  }
}
```
</details>

<details>
<summary><b>📄 app.module.ts</b></summary>

```ts
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptModule, NativeScriptHttpClientModule } from '@nativescript/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'

@NgModule({
  bootstrap: [AppComponent],
  imports: [NativeScriptModule, NativeScriptHttpClientModule, AppRoutingModule],
  declarations: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
```
</details>

<details>
<summary><b>📄 search/search.module.ts</b></summary>

```ts
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { SearchRoutingModule } from './search-routing.module'
import { SearchComponent } from './search.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
  declarations: [SearchComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SearchModule {}
```
</details>

<details open>
<summary><b>📄 search/search.component.ts</b></summary>

```ts
import { Component, OnInit } from '@angular/core'
import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  name: string = ''
  countries: Array<Country> = []
  message: string = ''

  constructor(private apiService: ApicallService) {}

  ngOnInit(): void {}

  searchCapital() {
    this.message = ''
    this.apiService.searchCountryByName(this.name).subscribe({
      next: (data: Country[]) => {
        console.log(data)
        this.countries = data
      },
      error: (err: any) => {
        console.log('Erreur : ' + err)
        this.countries = []
        this.message = String(err)
      },
    })
  }
}
```
</details>

<details open>
<summary><b>📄 search/search.component.html</b></summary>

```html
<ActionBar>
  <Label text="Search"></Label>
</ActionBar>

<StackLayout class="form">

  <TextField class="input" hint="Capital" [(ngModel)]="name"></TextField>

  <Button text="Search" class="btn btn-primary" (tap)="searchCapital()"></Button>

  @if (message) {
    <Label [text]="message" class="text-center" color="red"></Label>
  }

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
</details>

---

## 📱 Résultats

<table>
<tr>
<td align="center" width="50%"><img src="images/rx3.png" alt="Écran Search"><br><sub>1️⃣ Onglet <b>Search</b> : champ, bouton et liste vide</sub></td>
<td align="center" width="50%"><img src="images/rx5.png" alt="Résultat de la recherche"><br><sub>2️⃣ Recherche <b>Ottawa</b> : <code>Canada</code> / <code>Ottawa</code></sub></td>
</tr>
</table>

> [!TIP]
> ✅ **Résultat attendu obtenu :** la capitale saisie est envoyée à l'API via `HttpClient`, RxJS retourne un `Observable<Country[]>` et le pays correspondant s'affiche dans le `ListView`.

---

## ⚠️ Différences avec le cours et difficultés

| # | 🐞 Situation | 🔍 Explication | 🛠️ Solution |
|:---:|---|---|---|
| 1 | Le cours cite `ng generate class/service/component` | Les gabarits NativeScript n'ont pas de `angular.json` : ces commandes ne fonctionnent pas | Fichiers TypeScript créés **manuellement** |
| 2 | `[(ngModel)]` sur un `TextField` | Les formulaires template-driven nécessitent un module dédié | Ajouter `NativeScriptFormsModule` dans `search.module.ts` |
| 3 | `HttpClient` introuvable | `HttpClient` doit être fourni à l'application | Ajouter `NativeScriptHttpClientModule` dans `app.module.ts` |
| 4 | Propriétés de classe non initialisées (mode strict TypeScript) | `name: string;` sans valeur est refusé en mode strict | `id!: number`, `name: string = ''`, `countries: Country[] = []` |
| 5 | Fenêtre de l'émulateur coupée : onglets du bas inaccessibles | La fenêtre dépasse l'écran | Navigation avec `adb shell input tap` et captures avec `adb shell screencap` |

> [!NOTE]
> Le service gère aussi l'erreur : si l'API ne trouve rien, `catchError` renvoie `Capital not found!`, affiché en rouge dans l'application.

---

## 🧠 Concepts à retenir

<table>
<tr>
<td width="50%" valign="top">

### 🔭 Observable

| | |
|---|---|
| Nature | Flux de données asynchrone |
| Démarrage | Au `subscribe()` seulement |
| Retour de `HttpClient.get` | `Observable<T>` |

</td>
<td width="50%" valign="top">

### 🧩 Modules utilisés

| Module | Rôle |
|---|---|
| `NativeScriptHttpClientModule` | Active `HttpClient` |
| `NativeScriptFormsModule` | `[(ngModel)]` sur les champs natifs |
| `NativeScriptCommonModule` | `ListView`, directives communes |

</td>
</tr>
</table>

---

## ✅ Conclusion

Ce labo montre comment consommer une API REST dans une application NativeScript avec Angular :

- 🧱 un **service** injectable isole l'accès aux données ;
- 🔀 `pipe(map, catchError)` transforme les données et gère les erreurs ;
- 📬 `subscribe` déclenche la requête et reçoit le résultat ;
- 🔗 `NativeScriptHttpClientModule` et `NativeScriptFormsModule` sont **indispensables** ;
- 📋 le `ListView` affiche la collection `countries` mise à jour par la recherche.

<div align="center">

**🎉 Labo 5 terminé — Walid Lahsaien · 300156615**

</div>
