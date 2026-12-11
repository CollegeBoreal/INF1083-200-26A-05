# 🛰️ RxJS — INF1083

👤 **Younes Lounis** · 🆔 **300157416** · :octocat: [@lounisyounes](https://github.com/lounisyounes)
Collège Boréal · INF1083 — Développement d'applications · Automne 2026

---

## 🎯 Objectif

Construire un accès à des données avec **HttpClient** et **RxJS** dans une application **NativeScript Angular** à onglets : l'utilisateur saisit une capitale, le service retourne un **`Observable<Country[]>`** et les pays trouvés s'affichent dans un `ListView` et **dans la console**.

Projet réalisé : **`b300157416`**

```text
5.RxJS/300157416/
├── README.md
├── images/
│   ├── 01-search-vide.png
│   ├── 02-resultats.png
│   ├── 03-erreur.png
│   └── 04-console.png
└── b300157416/                         ← projet NativeScript (template tab-navigation-ng)
    └── src/app/
        ├── app.module.ts                   ← NativeScriptHttpClientModule
        ├── shared/
        │   ├── country.ts                  ← modèle de données
        │   └── apicall.service.ts          ← service HttpClient + RxJS
        └── search/
            ├── search.module.ts            ← NativeScriptFormsModule
            ├── search.component.ts         ← searchCapital() + console.log
            └── search.component.html       ← TextField [(ngModel)], Button, ListView
```

---

## ▶️ Exécuter le projet

```powershell
cd 5.RxJS\300157416\b300157416
npm install
ns run android
```

---

## 🅰️ 1. Création du projet

```powershell
ns create b300157416 --template @nativescript/template-tab-navigation-ng
cd b300157416
code .
```

> ⚠️ Le modèle n'a pas de fichier `angular.json` : les fichiers TypeScript ont été créés à la main.

---

## 🅱️ 2. Modèle de données — `shared/country.ts`

```typescript
export class Country {
  id: number;
  name: string;
  capital: string;
  region: string;
  population: number;
  flag: string;
}
```

---

## 🅲️ 3. Service — `shared/apicall.service.ts`

```typescript
searchCountryByName(name: string): Observable<Country[]> {
  return this.httpClient
    .get<any[]>('https://countries.nexperts.nl/capital/' + encodeURIComponent(name.trim()))
    .pipe(
      map((data: any[]) => data.map((c, i) => ({
        id: i,
        name: c.name.common,
        capital: c.capital ? c.capital[0] : '',
        region: c.region ?? '',
        population: c.population ?? 0,
        flag: c.flag ?? '',
      } as Country))),
      catchError(() => throwError(() => 'Capital not found!')),
    );
}
```

| Opérateur RxJS | Rôle |
|---|---|
| `Observable` | Flux de données asynchrone retourné par `HttpClient` |
| `pipe()` | Enchaîne les opérateurs |
| `map()` | Transforme la réponse de l'API en `Country[]` |
| `catchError()` + `throwError()` | Remplace l'erreur HTTP par le message *Capital not found!* |
| `subscribe()` | Déclenche la requête et reçoit le résultat |

---

## 🅳️ 4. HttpClient et formulaires

`app.module.ts` :

```typescript
imports: [NativeScriptModule, NativeScriptHttpClientModule, AppRoutingModule],
```

`search/search.module.ts` :

```typescript
imports: [NativeScriptCommonModule, NativeScriptFormsModule, SearchRoutingModule],
```

---

## 🆎 5. Composant Search

### `search.component.html`

```html
<TextField class="input" hint="Capital" [(ngModel)]="name"></TextField>

<Button text="Search" class="btn btn-primary" (tap)="searchCapital()"></Button>

<Label [text]="message"></Label>

<ListView [items]="countries" height="650">
  <ng-template let-item="item">
    <StackLayout>
      <Label [text]="item.flag + '  ' + item.name"></Label>
      <Label [text]="'Capitale : ' + item.capital"></Label>
      <Label [text]="'Région : ' + item.region + ' · Population : ' + item.population"></Label>
    </StackLayout>
  </ng-template>
</ListView>
```

### `search.component.ts`

```typescript
searchCapital() {
  this.apiService.searchCountryByName(this.name).subscribe({
    next: (data: Country[]) => {
      console.log(data);

      // Afficher les champs recherchés sur la console
      console.log(`Recherche : ${this.name}`);
      data.forEach((c) => {
        console.log(`Pays : ${c.name} | Capitale : ${c.capital} | Région : ${c.region} | Population : ${c.population}`);
      });

      this.afficher(data, `${data.length} résultat(s) pour « ${this.name} »`);
    },
    error: (erreur: string) => {
      console.log(`Erreur : ${erreur}`);
      this.afficher([], erreur);
    },
  });
}
```

> 💡 La réponse HTTP de NativeScript arrive **hors de la zone Angular** : sans correction, la console affiche les données mais l'écran reste sur *Recherche…*. La méthode `afficher()` utilise `NgZone.run()` et `ChangeDetectorRef.detectChanges()` pour mettre la vue à jour.

### ➕ Ajouts par rapport à l'exemple

| Ajout | Rôle |
|---|---|
| Champs `region`, `population`, `flag` | Plus d'informations sur chaque pays |
| Message de résultat | *7 résultat(s) pour « san »* |
| Gestion d'erreur | *Capital not found!* affiché à l'écran et dans la console |
| Champ vide | Message *Entrez une capitale.* sans appel à l'API |
| `returnPress` | La touche Entrée du clavier lance aussi la recherche |

---

## ▶️ 6. Exécution

```powershell
ns run android
```

> 💡 Sur Windows, Gradle demande le **JDK 17** (`JAVA_HOME`).

---

## ✅ 7. Résultat

| Onglet Search | Recherche « san » | Capitale introuvable |
|:---:|:---:|:---:|
| <img src="images/01-search-vide.png" width="230" alt="Onglet Search"> | <img src="images/02-resultats.png" width="230" alt="Résultats"> | <img src="images/03-erreur.png" width="230" alt="Erreur"> |

### 🖥️ Console

Les champs recherchés s'affichent dans la console :

<img src="images/04-console.png" width="900" alt="Console">

```text
JS: CONSOLE LOG: Recherche : san
JS: CONSOLE LOG: Pays : San Marino | Capitale : City of San Marino | Région : Europe | Population : 34132
JS: CONSOLE LOG: Pays : Costa Rica | Capitale : San José | Région : Americas | Population : 5309625
JS: CONSOLE LOG: Pays : Puerto Rico | Capitale : San Juan | Région : Americas | Population : 3203295
JS: CONSOLE LOG: Pays : El Salvador | Capitale : San Salvador | Région : Americas | Population : 6029976
JS: CONSOLE LOG: Pays : Yemen | Capitale : Sana'a | Région : Asia | Population : 32684503
JS: CONSOLE LOG: Pays : Chile | Capitale : Santiago | Région : Americas | Population : 20206953
JS: CONSOLE LOG: Pays : Dominican Republic | Capitale : Santo Domingo | Région : Americas | Population : 10771504
```

---

## 📚 Références

- [RxJS — Overview](https://rxjs.dev/guide/overview)
- [Angular — HttpClient](https://angular.dev/guide/http)
- [NativeScript — HTTP](https://docs.nativescript.org/guide/http)
