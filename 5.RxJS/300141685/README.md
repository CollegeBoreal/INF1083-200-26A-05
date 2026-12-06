# 🔁 RxJS — Recherche de pays par capitale

![NativeScript](https://img.shields.io/badge/NativeScript-9-65ADF1?logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![RxJS](https://img.shields.io/badge/RxJS-Observable-B7178C?logo=reactivex&logoColor=white)
![Android](https://img.shields.io/badge/Plateforme-Android-3DDC84?logo=android&logoColor=white)

| | |
|---|---|
| 👤 **Étudiant** | Souleymane Barry |
| 🆔 **Numéro** | 300141685 |
| 📚 **Cours** | INF1083 — Programmation mobile (Collège Boréal) |
| 📱 **Projet** | `b300141685` |

---

## 📝 Résumé

L'utilisateur **tape le nom d'une capitale** et touche **Search**. L'application appelle une **API REST** avec **HttpClient**. Le service renvoie un **`Observable<Country[]>`** (RxJS). Quand la réponse arrive, les pays correspondants s'affichent dans un **ListView**, avec leur drapeau.

### 💡 Pourquoi RxJS ?

Une requête sur Internet prend du temps. Avec RxJS, l'application **ne reste pas bloquée** : le service renvoie un **Observable**, c'est-à-dire une « promesse de données » qui arriveront plus tard. Le composant **s'abonne** (`subscribe`) et réagit dès que les données arrivent, ou qu'une erreur se produit.

```
 Utilisateur ──► Search ──► ApicallService ──► HttpClient ──► API
                                                              │
 ListView ◄── subscribe ◄── map() ◄── Observable ◄────────────┘
```

---

## 🚀 Création du projet

```powershell
cd 5.RxJS\300141685
ns create b300141685 --template @nativescript/template-tab-navigation-ng
cd b300141685
ns run android
```

Comme indiqué dans le cours, ce modèle n'a pas de fichier `angular.json` : les fichiers TypeScript ont été **créés à la main**.

---

## 🅱️ Le modèle de données — `src/app/shared/country.ts`

```typescript
export class Country {
  id: number = 0
  name: string = ''
  capital: string = ''
  region: string = ''
  flag: string = ''   // ajout : URL du drapeau
}
```

---

## 🅲️ Le service — `src/app/shared/apicall.service.ts`

```typescript
searchCountryByName(name: string): Observable<Country[]> {
  return this.httpClient
    .get<any[]>('https://countries.nexperts.nl/capital/' + name)
    .pipe(
      map((data: any[]) => data.map((c, i) => ({
        id: i,
        name: c.name.common,
        capital: c.capital ? c.capital[0] : '',
        region: c.subregion || c.region || '',
        flag: c.flags ? c.flags.png : '',
      }) as Country)),
      catchError((error) => {
        console.log('ERREUR API : ' + (error.message || JSON.stringify(error)))
        return throwError(() => 'Capital not found!')
      })
    )
}
```

| Opérateur RxJS | Rôle |
|---|---|
| `Observable<Country[]>` | Flux de données qui arrivera **plus tard** |
| `pipe()` | Enchaîne des opérateurs sur le flux |
| `map()` | **Transforme** la réponse brute de l'API en objets `Country` |
| `catchError()` | **Intercepte** l'erreur (capitale introuvable) et renvoie un message |
| `subscribe()` | Dans le composant : **reçoit** les données ou l'erreur |

> ✅ L'API `countries.nexperts.nl` est **gratuite et ne demande pas de clé**. Je n'ai donc pas eu besoin de la clé RapidAPI mentionnée dans le cours.

---

## 🅳️ HttpClient — `src/app/app.module.ts`

```typescript
@NgModule({
  bootstrap: [AppComponent],
  imports: [NativeScriptModule, AppRoutingModule],
  declarations: [AppComponent],
  providers: [provideNativeScriptHttpClient(withInterceptorsFromDi())],
})
export class AppModule {}
```

> ⚙️ **Note de version** : avec **NativeScript 9 / Angular 22**, `NativeScriptHttpClientModule` est remplacé par la fonction **`provideNativeScriptHttpClient()`**. Elle se place dans `providers` au lieu de `imports`, mais le rôle est le même : rendre **HttpClient** disponible dans toute l'application.

## 🆖 Formulaires Angular — `src/app/search/search.module.ts`

```typescript
@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
  declarations: [SearchComponent],
})
export class SearchModule {}
```

## 🆎 Le composant — `src/app/search/search.component.ts`

```typescript
searchCapital() {
  this.apiService.searchCountryByName(this.name.trim()).subscribe({
    next: (data: Country[]) => {
      console.log(data)
      this.countries = data
      this.message = '✅ ' + data.length + ' pays trouvé(s)'
      this.cdr.markForCheck()
    },
    error: (err) => {
      this.countries = []
      this.message = '❌ ' + err
      this.cdr.markForCheck()
    },
  })
}
```

> ⚙️ Le projet NativeScript 9 fonctionne **sans Zone.js** (*zoneless*). J'appelle donc `ChangeDetectorRef.markForCheck()` pour dire à Angular de **mettre l'écran à jour** quand la réponse de l'API arrive.

---

## 🆑 Le gabarit — `src/app/search/search.component.html`

```html
<TextField class="input" hint="Capital" [(ngModel)]="name"></TextField>
<Button text="Search" class="btn btn-primary" (tap)="searchCapital()"></Button>

<ListView [items]="countries" height="650">
  <ng-template let-item="item">
    <Image [src]="item.flag"></Image>
    <Label [text]="item.name"></Label>
    <Label [text]="item.capital"></Label>
  </ng-template>
</ListView>
```

| Syntaxe | Rôle |
|---|---|
| `[(ngModel)]="name"` | **Liaison bidirectionnelle** : le champ texte et la variable `name` restent synchronisés |
| `(tap)="searchCapital()"` | Lance la recherche quand on **touche** le bouton |
| `[items]="countries"` | Affiche le **tableau** de pays dans la liste |

**Améliorations ajoutées** : drapeau de chaque pays, région, message d'état (« ✅ 1 pays trouvé(s) » / « ❌ Capital not found! »), indicateur de chargement, et recherche avec la touche **Entrée** du clavier.

---

## 📸 Résultat

| 1. Écran de recherche | 2. Résultat (« Dakar ») | 3. Capitale introuvable |
|:---:|:---:|:---:|
| <img src="images/01-search.png" width="230"> | <img src="images/02-resultat.png" width="230"> | <img src="images/03-erreur.png" width="230"> |

**Console** : `console.log(data)` affiche le tableau de pays reçu (un seul résultat pour « Dakar ») :

```
[ { id: 0, name: "Senegal", capital: "Dakar", region: "Western Africa", flag: "https://countries.nexperts.nl/flags/sn.png" } ]
```

<img src="images/04-console.png" width="700">

---

## 🛠️ Problème rencontré et solution

Au collège, la recherche affichait toujours **« Capital not found! »**, même pour « Dakar ». Pour comprendre, j'ai ajouté dans `catchError` une ligne qui affiche **l'erreur réelle** dans la console, puis je l'ai lue avec `adb logcat` :

```
ERREUR API : Http failure response for https://countries.nexperts.nl/capital/Dakar: 0 Unknown Error
```

Le code **0** veut dire que la requête HTTPS a été **bloquée avant d'arriver au serveur**. Pourtant, `adb shell ping countries.nexperts.nl` répondait bien : le réseau du collège laissait passer le ping, mais **bloquait la connexion HTTPS** de l'émulateur.

✅ **Solution** : j'ai connecté le PC au **partage de connexion de mon téléphone**. La recherche a alors fonctionné du premier coup. Le code n'avait donc aucun problème.

> 💡 J'ai gardé le `console.log` de l'erreur dans `catchError` : sans lui, le message « Capital not found! » cachait la vraie cause.

---

## ✅ Résultat attendu — vérifié

- [x] L'utilisateur saisit une capitale dans le champ texte
- [x] Il appuie sur le bouton **Search**
- [x] Le service Angular utilise **HttpClient**
- [x] RxJS retourne un **`Observable<Country[]>`**
- [x] Les pays correspondants s'affichent dans le **ListView**

---

## 📚 Références

- [RxJS — Overview](https://rxjs-dev.firebaseapp.com/guide/overview)
- [Angular — Forms overview](https://angular.io/guide/forms-overview)
- [NativeScript — HTTP](https://docs.nativescript.org/angular/ng-framework-modules/http)
