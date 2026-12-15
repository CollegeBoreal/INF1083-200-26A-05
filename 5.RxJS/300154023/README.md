# 🛰️ RxJS — INF1083

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Programme :** Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  

---

## 🎯 Objectif

Construire un accès à des données avec **RxJS** dans une application NativeScript Angular :

- un **service** Angular qui interroge une API REST avec `HttpClient` ;
- un **`Observable<Country[]>`** transformé avec les opérateurs RxJS `map` et `catchError` ;
- un formulaire *Template Driven* (`[(ngModel)]`) pour saisir une capitale ;
- un `ListView` qui affiche les pays trouvés.

Projet réalisé : **`b300154023`**

---

## 🤔 Pourquoi RxJS ?

Un appel à une API prend du temps : la réponse arrive plus tard, de façon **asynchrone**. RxJS représente ces données comme un **flux** (`Observable`) auquel on s'abonne (`subscribe`).

| JavaScript classique | RxJS |
|---|---|
| Une valeur, tout de suite | Un flux de valeurs dans le temps |
| Callbacks ou `Promise` (une seule valeur) | `Observable` (zéro, une ou plusieurs valeurs) |
| Transformation manuelle des données | Opérateurs chaînés avec `pipe()` : `map`, `filter`, `catchError`… |
| La requête démarre tout de suite | La requête ne démarre qu'au `subscribe()` |

Dans ce laboratoire :

```text
HttpClient.get()  →  pipe( map(...), catchError(...) )  →  subscribe()  →  ListView
   (Observable)        transforme / gère l'erreur          reçoit Country[]   affiche
```

---

## 📁 Structure du travail

```text
5.RxJS/300154023/
├── README.md
├── images/
└── b300154023/
    ├── App_Resources/Android/src/main/res/
    │   ├── raw/avast_root.pem            ← voir « Problèmes rencontrés »
    │   └── xml/network_security.xml
    └── src/app/
        ├── app.module.ts                 ← NativeScriptHttpClientModule
        ├── search/
        │   ├── search.component.ts       ← appel du service + subscribe
        │   ├── search.component.html     ← TextField, Button, ListView
        │   ├── search.component.scss
        │   └── search.module.ts          ← NativeScriptFormsModule
        └── shared/
            ├── country.ts                ← modèle de données
            └── apicall.service.ts        ← HttpClient + RxJS
```

Les dossiers `node_modules/`, `platforms/` et `hooks/` sont exclus par le `.gitignore` du projet.

---

## 🅰️ 1. Création du projet

```powershell
ns create b300154023 --template @nativescript/template-tab-navigation-ng
cd b300154023
code .
```

Le patron crée une application à trois onglets : **Home**, **Browse** et **Search**.

<img src="images/01-application-onglets.png" alt="Application à onglets" width="250">

> Comme l'indique l'énoncé, ce patron n'a pas de fichier `angular.json`, donc `ng generate` ne fonctionne pas : les fichiers ont été créés à la main.

---

## 🅱️ 2. Modèle de données — `shared/country.ts`

```bash
mkdir -p src/app/shared
touch src/app/shared/country.ts
```

```typescript
export class Country {
  id: number
  name: string
  capital: string
}
```

---

## 🅲️ 3. Service APICall — `shared/apicall.service.ts`

```typescript
import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable, throwError } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { Country } from './country'

@Injectable({
  providedIn: 'root',
})
export class ApicallService {
  constructor(private httpClient: HttpClient) {}

  searchCountryByName(name: string): Observable<Country[]> {
    return this.httpClient
      .get<any[]>('https://countries.nexperts.nl/capital/' + encodeURIComponent(name.trim()))
      .pipe(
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
        catchError((error) => {
          console.log('Erreur HTTP : ' + (error.status ?? '') + ' ' + (error.message ?? error))
          return throwError(() => 'Capital not found!')
        }),
      )
  }
}
```

- **`map`** transforme la réponse brute de l'API (des objets très détaillés) en tableau de `Country` simples ;
- **`catchError`** intercepte l'erreur (par exemple 404 si la capitale n'existe pas) et la remplace par le message `Capital not found!` ;
- J'ai ajouté `encodeURIComponent(name.trim())` pour que les espaces et les accents soient acceptés dans l'URL (ex. « Mexico City »), et un `console.log` du vrai code d'erreur HTTP pour faciliter le dépannage.

---

## 🅳️ 4. HttpClient — `app.module.ts`

```typescript
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptHttpClientModule, NativeScriptModule } from '@nativescript/angular'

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

---

## 🆎 5. Composant Search — `search/search.component.ts`

```typescript
import { ChangeDetectorRef, Component, OnInit } from '@angular/core'
import { ApicallService } from '../shared/apicall.service'
import { Country } from '../shared/country'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  name: string
  countries: Array<Country> = []
  message = ''

  constructor(
    private apiService: ApicallService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {}

  searchCapital() {
    if (!this.name || !this.name.trim()) {
      this.countries = []
      this.message = 'Entrez le nom d’une capitale.'
      return
    }

    this.message = 'Recherche…'
    this.apiService.searchCountryByName(this.name).subscribe({
      next: (data: Country[]) => {
        console.log(data)
        console.log(JSON.stringify(data))
        this.countries = data
        this.message = data.length + ' résultat(s) pour « ' + this.name.trim() + ' »'
        // Angular 22 is zoneless by default: mark the view so it refreshes with the HTTP response
        this.cdr.markForCheck()
      },
      error: (err: string) => {
        console.log(err)
        this.countries = []
        this.message = err
        this.cdr.markForCheck()
      },
    })
  }
}
```

Par rapport à l'énoncé, j'ai ajouté :

- une **vérification du champ vide** (pas d'appel à l'API sans texte) ;
- la gestion de l'**erreur** dans `subscribe` (sinon « Capital not found! » n'était jamais affiché à l'utilisateur) ;
- un **message d'état** (« Recherche… », nombre de résultats ou erreur) ;
- `ChangeDetectorRef.markForCheck()` — voir « Problèmes rencontrés ».

---

## 🆑 6. Gabarit Search — `search/search.component.html`

```html
<ActionBar>
  <Label text="Search"></Label>
</ActionBar>

<StackLayout class="form recherche">
  <TextField class="input" hint="Capital" autocapitalizationType="none" returnKeyType="search"
    (returnPress)="searchCapital()" [(ngModel)]="name"></TextField>

  <Button text="Search" class="btn btn-primary" (tap)="searchCapital()"></Button>

  <Label [text]="message" textWrap="true" class="message"></Label>

  <ListView [items]="countries" height="650">
    <ng-template let-item="item">
      <StackLayout class="pays">
        <Label [text]="item.name" class="pays__nom"></Label>
        <Label [text]="'Capitale : ' + item.capital" class="pays__capitale"></Label>
      </StackLayout>
    </ng-template>
  </ListView>
</StackLayout>
```

| Liaison | Rôle |
|---|---|
| `[(ngModel)]="name"` | Liaison **bidirectionnelle** : le texte saisi met à jour la propriété `name` |
| `(tap)="searchCapital()"` | Liaison d'**évènement** : le bouton lance la recherche (la touche « Rechercher » du clavier aussi, avec `(returnPress)`) |
| `[items]="countries"` | Liaison de **propriété** : le `ListView` affiche la collection `countries` |

> **Remarque :** les notes de l'énoncé écrivent `[tap]="..."`, mais un évènement se lie avec des **parenthèses** : `(tap)="..."`, comme dans le gabarit de l'énoncé.

---

## 🆖 7. Formulaires — `search/search.module.ts`

```typescript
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

Sans `NativeScriptFormsModule`, `[(ngModel)]` ne fonctionne pas sur un `TextField`.

---

## ▶️ 8. Exécution

```powershell
ns run android
```

<img src="images/06-ns-run-android.png" alt="Compilation et installation" width="800">

Les 21 avertissements de webpack viennent des feuilles de style Sass du patron (`@import` est déprécié dans Dart Sass). Ils n'empêchent pas la compilation et ne concernent pas mon code.

---

## ✅ 9. Résultat attendu

1. L'utilisateur saisit une capitale dans le champ texte ;
2. il appuie sur **Search** ;
3. le service utilise `HttpClient` ;
4. RxJS retourne un `Observable<Country[]>` ;
5. les pays correspondants s'affichent dans le `ListView`.

| Onglet Search | « ottawa » | « london » | Capitale inconnue |
|:---:|:---:|:---:|:---:|
| <img src="images/02-onglet-search.png" width="190"> | <img src="images/03-recherche-ottawa.png" width="190"> | <img src="images/04-recherche-london.png" width="190"> | <img src="images/05-capitale-introuvable.png" width="190"> |

### Console

```text
CONSOLE LOG: [ { id: 0, name: "Canada", capital: "Ottawa" } ]
CONSOLE LOG: [{"id":0,"name":"Canada","capital":"Ottawa"}]
CONSOLE LOG: [ { id: 0, name: "United Kingdom", capital: "London" } ]
CONSOLE LOG: [{"id":0,"name":"United Kingdom","capital":"London"}]
CONSOLE LOG: Erreur HTTP : 404 Http failure response for https://countries.nexperts.nl/capital/xyzabc: 404 Not Found
CONSOLE LOG: Capital not found!
```

<img src="images/07-console-observable.png" alt="Console : données reçues par l'Observable" width="800">

> L'API `countries.nexperts.nl` utilisée dans l'énoncé ne demande pas de clé : la clé RapidAPI n'a donc pas été nécessaire.

---

## ⚠️ Problèmes rencontrés et solutions

### 1. « Capital not found! » même pour Ottawa — certificat de l'antivirus

Toutes les recherches échouaient. En affichant la vraie erreur dans `catchError`, j'ai obtenu :

```text
Erreur HTTP : 0 Http failure response for https://countries.nexperts.nl/capital/ottawa: 0 Unknown Error
```

Le statut **0** signifie que la connexion n'a même pas abouti. L'émulateur avait bien accès à Internet (`ping` réussi), mais l'antivirus **Avast** de mon ordinateur intercepte les connexions HTTPS et les signe avec son propre certificat :

```text
issuer=OU=generated by Avast Antivirus for SSL/TLS scanning, O=Avast Web/Mail Shield, CN=Avast Web/Mail Shield Root
```

Android ne reconnaît pas ce certificat et refuse la connexion.

**Solution :** ajouter le certificat racine d'Avast (`res/raw/avast_root.pem`) dans la configuration de sécurité réseau de l'application, **seulement pour les versions de développement** (`debug-overrides`). La version publiée (*release*) n'est pas touchée.

```xml
<debug-overrides>
  <trust-anchors>
    <certificates src="@raw/avast_root" />
  </trust-anchors>
</debug-overrides>
```

Sur un ordinateur sans Avast, cette section n'a aucun effet.

### 2. L'écran affichait le résultat de la recherche précédente

Après la correction 1, la console montrait les bonnes données, mais l'écran restait sur « Recherche… » ; la liste ne se mettait à jour qu'à la recherche suivante, avec le résultat précédent.

**Cause :** Angular 22 fonctionne par défaut **sans zone.js** (*zoneless*). Un clic déclenche la mise à jour de l'affichage, mais pas l'arrivée d'une réponse HTTP. Le code de l'énoncé a été écrit pour les anciennes versions d'Angular.

**Solution :** appeler `this.cdr.markForCheck()` (de `ChangeDetectorRef`) après avoir reçu les données, pour demander à Angular de redessiner le composant.

### 3. Fichier temporaire verrouillé pendant la compilation

```text
Error in action chain: UNKNOWN: unknown error, open '...\platforms\tempPlugin\core\build.gradle'
```

**Solution :** arrêter les processus Gradle, supprimer `platforms\tempPlugin`, puis relancer `ns run android`.

---

## 🧠 Commandes utilisées

| Commande | Utilité |
|---|---|
| `ns create b300154023 --template @nativescript/template-tab-navigation-ng` | Créer le projet à onglets |
| `mkdir -p src/app/shared` | Créer le dossier partagé |
| `touch src/app/shared/country.ts` | Créer le modèle |
| `touch src/app/shared/apicall.service.ts` | Créer le service |
| `ns run android` | Compiler et lancer sur l'émulateur |
| `adb logcat -s JS` | Lire les `console.log` de l'application |

---

## 📝 Conclusion

Ce laboratoire m'a montré comment RxJS gère les données asynchrones : le service retourne un `Observable`, les opérateurs `map` et `catchError` transforment la réponse et gèrent les erreurs, et le composant s'abonne avec `subscribe` pour recevoir les pays. J'ai aussi appris à diagnostiquer de vrais problèmes : une erreur HTTP de statut 0 causée par un certificat d'antivirus, et une vue qui ne se rafraîchit pas avec Angular *zoneless*.

---

**INF1083 — RxJS | 300154023**
