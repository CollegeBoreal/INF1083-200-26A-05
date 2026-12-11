# 🍲 MiamBoréal — Projet mobile INF1083

👤 **Younes Lounis** · 🆔 **300157416** · [@lounisyounes](https://github.com/lounisyounes)
Collège Boréal · INF1083 — Développement d'applications · Automne 2026

<img src="images/01-accueil.png" width="230" alt="Accueil MiamBoréal">

---

## 📝 Résumé du projet

**MiamBoréal** est une application mobile de **recettes de cuisine**. Elle permet de :

- découvrir une **recette du jour** choisie au hasard (et en tirer une autre 🎲) ;
- parcourir les recettes par **catégorie** (bœuf, poulet, pâtes, desserts, végétarien…) ;
- **rechercher** une recette par son nom ;
- voir le **détail** d'une recette : photo, origine, ingrédients, préparation, vidéo YouTube ;
- ajouter des recettes à ses **favoris**, enregistrés sur le téléphone (ils restent après un redémarrage) ;
- **partager** une recette (liste des ingrédients) avec une autre application.

Les données viennent de l'API publique **[TheMealDB](https://www.themealdb.com/api.php)**.

## ▶️ Exécuter le projet

```powershell
cd 7.Projects\300157416\b300157416
npm install
ns run android
```

> Une connexion Internet est nécessaire (API TheMealDB).

---

## 🎨 Design manuel

```text
┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│     🍲 MiamBoréal     │   │      Recherche       │   │     Mes favoris      │
├──────────────────────┤   ├──────────────────────┤   ├──────────────────────┤
│ Recette du jour      │   │ [ Nom du plat… ][🔍] │   │ 2 recette(s)         │
│ ┌──────────────────┐ │   │ (chicken)(pasta)(…)  │   │ [img] Chicken Handi ✕│
│ │      photo       │ │   │ 25 résultat(s)       │   │ [img] Linguine      ✕│
│ └──────────────────┘ │   │ [img] Chicken Handi  │   │                      │
│ [🎲 Une autre recette]│   │ [img] Chicken Mandi  │   │                      │
│ Catégories           │   │ [img] …              │   │                      │
│ [Beef]   [Chicken]   │   │                      │   │                      │
│ [Dessert][Lamb] …    │   │                      │   │                      │
├──────────────────────┤   ├──────────────────────┤   ├──────────────────────┤
│ 🏠 Accueil │ 🔍 │ ⭐   │   │ 🏠 │ 🔍 Recherche │ ⭐ │   │ 🏠 │ 🔍 │ ⭐ Favoris   │
└──────────────────────┘   └──────────────────────┘   └──────────────────────┘
            │                          │                          │
            └──────────────► Détail d'une recette ◄───────────────┘
                     photo · ingrédients · préparation
                     [☆ Favori] [↗ Partager] [▶ Vidéo]
```

Couleur principale : orange `#ea580c` (barre de titre et onglet actif).

---

## 🧩 Technique

### Patron (*template*)

| Élément | Valeur |
|---|---|
| Template | **`@nativescript/template-tab-navigation-ng`** (onglets en bas, Angular) |
| Création | `ns create b300157416 --template @nativescript/template-tab-navigation-ng` |
| Cadriciel | NativeScript 9 · Angular 22 · RxJS 7 |

### Plugins

| Plugin | Utilisation |
|---|---|
| **`@nativescript/social-share`** | Bouton **↗ Partager** : ouvre la fenêtre de partage Android avec le texte de la recette |
| `@nativescript/core` — `ApplicationSettings` | Enregistre les **favoris** sur le téléphone |
| `@nativescript/core` — `Utils.openUrl` | Ouvre la **vidéo YouTube** de la recette |
| `NativeScriptHttpClientModule` (`@nativescript/angular`) | Appels HTTP vers l'API |
| `NativeScriptFormsModule` (`@nativescript/angular`) | `[(ngModel)]` du champ de recherche |

```powershell
npm install @nativescript/social-share
```

### Pages (3 onglets + 2 pages de navigation)

| Onglet / page | Composant | Contenu |
|---|---|---|
| 🏠 **Accueil** | `home/home.component` | Recette du jour (aléatoire) + grille des catégories |
| ↳ Catégorie | `home/categorie/categorie.component` | Liste des recettes d'une catégorie |
| 🔍 **Recherche** | `browse/browse.component` | Champ de recherche, suggestions, liste des résultats |
| ⭐ **Favoris** | `search/search.component` | Recettes enregistrées, bouton ✕ pour retirer |
| ↳ Détail d'une recette | `shared/recette-detail/recette-detail.component` | Partagé par les 3 onglets (route `recette/:id`) |

### Accès à une base de données (API)

API REST **TheMealDB** — `https://www.themealdb.com/api/json/v1/1`

| Méthode du service | Point d'accès | Page |
|---|---|---|
| `auHasard()` | `/random.php` | Accueil |
| `categories()` | `/categories.php` | Accueil |
| `parCategorie(nom)` | `/filter.php?c=<nom>` | Catégorie |
| `rechercher(texte)` | `/search.php?s=<texte>` | Recherche |
| `parId(id)` | `/lookup.php?i=<id>` | Détail |

```text
b300157416/src/app/
├── app.component.html            ← TabView : Accueil / Recherche / Favoris
├── app.module.ts                 ← NativeScriptHttpClientModule
├── app-routing.module.ts         ← une route par onglet (outlets)
├── home/                         ← onglet Accueil + page Catégorie
├── browse/                       ← onglet Recherche
├── search/                       ← onglet Favoris
└── shared/
    ├── recette.ts                ← interfaces Categorie, Recette, Ingredient
    ├── recette.service.ts        ← appels HttpClient + RxJS (map, catchError)
    ├── favoris.service.ts        ← ApplicationSettings + BehaviorSubject
    ├── recette-detail/           ← page Détail (favori, partage, vidéo)
    └── shared.module.ts
```

Extrait de `recette.service.ts` :

```typescript
rechercher(texte: string): Observable<Recette[]> {
  return this.http.get<any>(`${API}/search.php?s=${encodeURIComponent(texte.trim())}`).pipe(
    map((r) => (r.meals ?? []).map((m: any) => this.versRecette(m))),
    catchError(() => throwError(() => 'La recherche a échoué.')),
  )
}
```

Extrait de `favoris.service.ts` :

```typescript
private readonly sujet = new BehaviorSubject<RecetteResume[]>(this.lire())
readonly favoris$ = this.sujet.asObservable()

basculer(recette: RecetteResume): boolean {
  const liste = this.sujet.value
  const nouvelle = this.estFavori(recette.id)
    ? liste.filter((r) => r.id !== recette.id)
    : [{ id: recette.id, nom: recette.nom, image: recette.image }, ...liste]
  ApplicationSettings.setString(CLE, JSON.stringify(nouvelle))
  this.sujet.next(nouvelle)
  return this.estFavori(recette.id)
}
```

> 💡 Les réponses HTTP arrivent hors de la zone Angular dans NativeScript : chaque page utilise `NgZone.run()` + `ChangeDetectorRef.detectChanges()` pour mettre l'écran à jour.

---

## 📸 Captures d'écran

| Accueil | Catégories | Catégorie « Pasta » |
|:---:|:---:|:---:|
| <img src="images/01-accueil.png" width="230" alt="Accueil"> | <img src="images/02-categories.png" width="230" alt="Catégories"> | <img src="images/03-categorie.png" width="230" alt="Catégorie Pasta"> |

| Détail d'une recette | Partager (plugin social-share) | Recherche « chicken » |
|:---:|:---:|:---:|
| <img src="images/04-recette.png" width="230" alt="Détail"> | <img src="images/05-partager.png" width="230" alt="Partager"> | <img src="images/06-recherche.png" width="230" alt="Recherche"> |

| Favoris | Favoris après redémarrage de l'application |
|:---:|:---:|
| <img src="images/07-favoris.png" width="230" alt="Favoris"> | <img src="images/08-favoris-redemarrage.png" width="230" alt="Favoris enregistrés"> |

## 🖥️ Console

<img src="images/09-console.png" width="800" alt="Console">

```text
JS: CONSOLE LOG: Favoris : 1 recette(s)
JS: CONSOLE LOG: Recette du jour : Raspberry mousse (Polish)
JS: CONSOLE LOG: Catégories : Beef, Chicken, Dessert, Lamb, Miscellaneous, Pasta, Pork, Seafood, Side, Starter, Vegan, Vegetarian, Breakfast, Goat
JS: CONSOLE LOG: Recherche "chicken" : 25 résultat(s)
JS: CONSOLE LOG:   - Chicken Handi | Chicken | India
JS: CONSOLE LOG: Recette : Chicken Handi | Chicken | India | 16 ingrédients
JS: CONSOLE LOG: Favoris : 2 recette(s)
JS: CONSOLE LOG: Ajouté aux favoris : Chicken Handi
```

---

## 📚 Références

- [TheMealDB — API gratuite](https://www.themealdb.com/api.php)
- [NativeScript Marketplace](https://market.nativescript.org)
- [@nativescript/social-share](https://docs.nativescript.org/plugins/social-share)
- [NativeScript — ApplicationSettings](https://docs.nativescript.org/core/application-settings)
