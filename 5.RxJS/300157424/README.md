# 🌍 Recherche de capitale — RxJS

| | |
|---|---|
| **Étudiant** | Madjid Bouamara |
| **Matricule** | 300157424 |
| **Cours** | INF1083 — Développement d'applications |
| **Laboratoire** | 5.RxJS |
| **Projet** | [`b300157424`](b300157424) |

---

## 🎯 Objectif

Construire un accès à des données avec **RxJS** dans une application mobile **NativeScript + Angular** à onglets. L'utilisateur tape une capitale, l'application appelle une API REST avec `HttpClient`, et RxJS renvoie un **`Observable<Country[]>`** dont les résultats s'affichent dans un `ListView`.

En plus du nom du pays et de sa capitale demandés dans l'énoncé, j'affiche le **drapeau**, la **région** et la **population**, avec un indicateur de chargement et un message d'erreur.

---

## 🫵 Résultat

![Application et console](images/application-et-console.png)

| Téléphone (Pixel 8) | Console |
|---|---|
| ![Recherche](images/recherche-telephone.png) | ![Console](images/console-rxjs.png) |

Recherche de **Ottawa** → 🇨🇦 **Canada**, Americas, 41 651 653 habitants.

---

## 🚀 1. Création du projet

```powershell
cd INF1083-200-26A-05\5.RxJS\300157424
ns create b300157424 --template @nativescript/template-tab-navigation-ng
cd b300157424
ns run android
```

Le modèle crée 3 onglets : **Home**, **Browse** et **Search**. Mon travail est dans l'onglet **Search**.

Comme l'indique l'énoncé, ce modèle n'a pas de fichier `angular.json` : les commandes `ng generate` ne marchent pas, j'ai donc créé les fichiers TypeScript à la main.

```text
src/app/
├── app.module.ts                 → ajout de NativeScriptHttpClientModule
├── shared/
│   ├── country.ts                → le modèle de données
│   └── apicall.service.ts        → le service qui appelle l'API (RxJS)
└── search/
    ├── search.module.ts          → ajout de NativeScriptFormsModule
    ├── search.component.ts       → la logique de recherche
    └── search.component.html     → l'interface
```

---

## 🅱️ 2. Le modèle — `shared/country.ts`

```typescript
export class Country {
  id: number
  name: string
  capital: string
  region: string
  population: number
  flag: string
}
```

---

## 🅲 3. Le service RxJS — `shared/apicall.service.ts`

L'API utilisée : `https://countries.nexperts.nl/capital/{capitale}`

```typescript
searchCountryByName(name: string): Observable<Country[]> {
  return this.httpClient.get<any[]>(this.api + encodeURIComponent(name.trim())).pipe(
    tap((data) => console.log('Réponse brute : ' + data.length + ' pays')),
    map((data: any[]) =>
      data.map((c, i) => ({
        id: i,
        name: c.name?.common ?? '?',
        capital: c.capital ? c.capital[0] : '',
        region: c.region ?? '',
        population: c.population ?? 0,
        flag: c.flag ?? '',
      }) as Country),
    ),
    catchError(() => throwError(() => 'Capitale introuvable !')),
  )
}
```

### Les opérateurs RxJS utilisés

| Opérateur | Rôle dans mon application |
|---|---|
| `Observable` | Représente la réponse de l'API, qui arrivera **plus tard** (asynchrone). |
| `pipe()` | Enchaîne les opérateurs les uns après les autres sur le flux. |
| `tap` | Observe le flux **sans le modifier** : j'affiche le nombre de pays reçus dans la console. |
| `map` | **Transforme** la réponse brute de l'API (très détaillée) en objets `Country` simples. |
| `catchError` | Intercepte une erreur HTTP (capitale inconnue) et la remplace par un message clair. |
| `finalize` | S'exécute à la fin, succès ou erreur : j'arrête l'indicateur de chargement. |
| `subscribe` | Démarre la requête. Sans `subscribe`, l'Observable ne fait **rien**. |

---

## 🅳 4. HttpClient et Forms

**`app.module.ts`** : `NativeScriptHttpClientModule` donne accès à `HttpClient` dans toute l'application.

```typescript
imports: [NativeScriptModule, NativeScriptHttpClientModule, AppRoutingModule],
```

**`search/search.module.ts`** : `NativeScriptFormsModule` active `[(ngModel)]` sur les `TextField`.

```typescript
imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
```

---

## 🆎 5. Le composant — `search/search.component.ts`

```typescript
searchCapital(): void {
  this.chargement = true
  this.apiService
    .searchCountryByName(this.name)
    .pipe(finalize(() => this.afficher(() => (this.chargement = false))))
    .subscribe({
      next: (data: Country[]) => {
        console.log('Résultat : ' + data.map((c) => c.name + ' (' + c.capital + ')').join(', '))
        this.afficher(() => {
          this.countries = data
          this.message = data.length + ' pays trouvé(s)'
        })
      },
      error: (err) => {
        this.afficher(() => {
          this.countries = []
          this.message = 'Erreur : ' + err
        })
      },
    })
}

private afficher(miseAJour: () => void): void {
  this.zone.run(() => {
    miseAJour()
    this.cdr.detectChanges()
  })
}
```

> 💡 **Problème rencontré :** au premier essai, la console affichait « Réponse brute : 1 pays » mais l'écran restait bloqué sur le chargement. Sur NativeScript, la réponse HTTP peut arriver **en dehors de la zone Angular** : Angular ne sait alors pas qu'il doit redessiner l'écran. J'ai corrigé en faisant les mises à jour dans `NgZone.run()` puis en appelant `ChangeDetectorRef.detectChanges()`.

---

## 🆑 6. L'interface — `search/search.component.html`

```xml
<StackLayout class="p-4">
  <TextField hint="Capitale (ex. Ottawa)" [(ngModel)]="name"
             returnKeyType="search" (returnPress)="searchCapital()"></TextField>
  <Button text="Rechercher" (tap)="searchCapital()"></Button>

  <ActivityIndicator [busy]="chargement"></ActivityIndicator>
  <Label [text]="message" textWrap="true"></Label>

  <ListView [items]="countries" height="500">
    <ng-template let-item="item">
      <GridLayout columns="60, *" rows="auto, auto, auto">
        <Label col="0" rowSpan="3" [text]="item.flag"></Label>
        <Label col="1" row="0" [text]="item.name"></Label>
        <Label col="1" row="1" [text]="'Capitale : ' + item.capital"></Label>
        <Label col="1" row="2" [text]="item.region + ' — ' + item.population + ' habitants'"></Label>
      </GridLayout>
    </ng-template>
  </ListView>
</StackLayout>
```

| Liaison | Rôle |
|---|---|
| `[(ngModel)]="name"` | Liaison **bidirectionnelle** (Template Driven Forms) entre le champ et la variable `name`. |
| `(tap)` / `(returnPress)` | Lancent la recherche (bouton, ou touche « Entrée » du clavier). |
| `[items]="countries"` | Le `ListView` affiche chaque pays du tableau. |
| `[busy]="chargement"` | Affiche la roue de chargement pendant la requête. |

---

## ✅ Conclusion

RxJS permet de traiter une réponse asynchrone comme un **flux** : on la transforme (`map`), on l'observe (`tap`), on gère les erreurs (`catchError`), puis on s'abonne (`subscribe`) pour l'afficher. J'ai aussi compris une particularité de NativeScript : le résultat doit revenir dans la zone Angular pour que l'écran se mette à jour.
