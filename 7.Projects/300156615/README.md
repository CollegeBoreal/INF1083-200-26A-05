<div align="center">

<img src="images/banner.png" alt="Cuisto" width="100%"/>

# 🍳 Cuisto — Application de recettes du monde

![NativeScript](https://img.shields.io/badge/NativeScript-9.1-3d5afe?style=for-the-badge)
![Angular](https://img.shields.io/badge/Angular-22-dd0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![API](https://img.shields.io/badge/API-TheMealDB-f97316?style=for-the-badge)
![Android](https://img.shields.io/badge/Android-API%2037-3ddc84?style=for-the-badge&logo=android&logoColor=white)

**INF1083 – Développement d'applications · Automne 2026 · Collège Boréal**

</div>

---

## 👤 Identité

| | |
|---|---|
| **Étudiant** | Walid Lahsaien |
| **Numéro étudiant** | `300156615` |
| **Cours** | INF1083 – Développement d'applications |
| **Laboratoire** | 7.Projects (projet libre) |
| **Nom de l'application** | **Cuisto** |

## 📑 Table des matières

1. [Résumé du projet](#-résumé-du-projet)
2. [Design](#-design)
3. [Partie technique](#-partie-technique) (templates, plugins, pages, API)
4. [Architecture](#-architecture)
5. [Création pas à pas](#-création-pas-à-pas)
6. [Résultats](#-résultats)
7. [Difficultés rencontrées](#-difficultés-rencontrées)
8. [Conclusion](#-conclusion)

---

## 📝 Résumé du projet

**Cuisto** est une application mobile Android qui aide à décider quoi cuisiner. Elle propose :

- 🎲 une **recette du jour** aléatoire, avec un bouton « Une autre idée » ;
- 🏷️ une **navigation par catégories** (Chicken, Beef, Dessert, etc.) ;
- 🔎 une **recherche** de recettes par nom ;
- 📖 une **fiche détaillée** : photo, ingrédients avec quantités, instructions ;
- ❤️ des **favoris** conservés sur le téléphone, même après fermeture de l'app ;
- 📤 le **partage** d'une recette vers les autres applications.

Toutes les données viennent de l'API publique gratuite **[TheMealDB](https://www.themealdb.com/api.php)**.

## 🎨 Design

Palette chaude, inspirée de la cuisine, appliquée par un thème SCSS commun (`src/_app-common.scss`).

| Rôle | Couleur |
|---|---|
| Orange principal (barre d'action, boutons) | `#f97316` |
| Orange actif (onglet sélectionné) | `#ea580c` |
| Fond crème | `#fff7ed` |
| Texte principal | `#292524` |
| Texte secondaire | `#78716c` |

Cartes blanches aux coins arrondis, grande image « hero » sur l'accueil, puces de catégories défilantes, onglets en bas.

> [!NOTE]
> Le thème par défaut de NativeScript met les `Label` en majuscules initiales (« Recette Du Jour »). Corrigé globalement avec `Label { text-transform: none; }`.

---

## 🛠️ Partie technique

### Template utilisé

| Template | Commande |
|---|---|
| `@nativescript/template-tab-navigation-ng` | `ns create cuisto --template @nativescript/template-tab-navigation-ng` |

### Plugins

| Plugin / module | Source | Usage |
|---|---|---|
| [`@nativescript/social-share`](https://market.nativescript.org) v2.3.0 | **market.nativescript.org** | `shareText()` : partager une recette |
| `ApplicationSettings` | `@nativescript/core` | Stockage local des favoris |
| `NativeScriptHttpClientModule` | `@nativescript/angular` | Appels HTTP vers l'API |
| `NativeScriptFormsModule` | `@nativescript/angular` | `[(ngModel)]` sur le champ de recherche |
| `@nativescript/theme` | template | Thème de base |

```powershell
ns plugin add @nativescript/social-share
```

### Pages (minimum 3 requis ✅)

| # | Page | Rôle |
|---|---|---|
| 1 | 🏠 **Accueil** (onglet) | Recette du jour + catégories + liste |
| 2 | 🔎 **Recherche** (onglet) | Recherche par nom |
| 3 | ❤️ **Favoris** (onglet) | Recettes enregistrées |
| + | 📖 **Détail d'une recette** | Ouverte depuis chaque onglet |

### Accès à une base de données (API) ✅

API REST **TheMealDB** (clé de test `1`) : `https://www.themealdb.com/api/json/v1/1/`

| Endpoint | Utilisation |
|---|---|
| `random.php` | Recette du jour |
| `categories.php` | Puces de catégories |
| `filter.php?c={catégorie}` | Liste d'une catégorie |
| `search.php?s={texte}` | Recherche |
| `lookup.php?i={id}` | Détail d'une recette |

---

## 🧩 Architecture

```mermaid
flowchart TD
    A[AppComponent<br/>TabView en bas] --> H[Accueil]
    A --> S[Recherche]
    A --> F[Favoris]
    H --> D[Détail recette]
    S --> D
    F --> D
    H & S & D --> M[MealService<br/>HttpClient]
    D & F --> V[FavoritesService<br/>ApplicationSettings]
    M --> API[(TheMealDB)]
```

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant C as SearchComponent
    participant S as MealService
    participant API as TheMealDB
    U->>C: tape « chicken » + Entrée
    C->>S: search("chicken")
    S->>API: GET search.php?s=chicken
    API-->>S: JSON
    S-->>C: MealSummary[]
    C->>C: detectChanges()
    C-->>U: liste de cartes
```

### Arborescence

```
cuisto/
└── src/
    ├── _app-common.scss          # thème Cuisto
    └── app/
        ├── app.component.html    # TabView (3 onglets)
        ├── app-routing.module.ts
        ├── home/                 # Accueil
        ├── search/               # Recherche
        ├── favoris/              # Favoris
        └── shared/
            ├── meal.ts               # modèles + conversion JSON
            ├── meal.service.ts       # appels API
            ├── favorites.service.ts  # favoris persistants
            ├── recipe-card/          # carte réutilisable
            └── recipe-detail/        # page détail
```

---

## 🚀 Création pas à pas

### 1️⃣ Créer le projet

```powershell
ns create cuisto --template @nativescript/template-tab-navigation-ng
```

### 2️⃣ Installer le plugin

```powershell
cd cuisto
ns plugin add @nativescript/social-share
```

### 3️⃣ Lancer sur l'émulateur

```powershell
ns run android
```

### 4️⃣ Code essentiel

<details>
<summary>📡 <code>meal.service.ts</code> : appels API</summary>

```ts
search(query: string): Observable<MealSummary[]> {
  return this.http.get<any>(`${BASE}search.php?s=${encodeURIComponent(query)}`).pipe(
    timeout(15000),
    map((r) => (r.meals || []).map((m: any) => toSummary(m))),
    catchError(this.fail('La recherche a échoué. Vérifie ta connexion.'))
  );
}
```

</details>

<details>
<summary>❤️ <code>favorites.service.ts</code> : favoris persistants</summary>

```ts
toggle(meal: MealDetail | MealSummary): boolean {
  const list = this.subject.value
  if (this.isFavorite(meal.id)) {
    this.save(list.filter((m) => m.id !== meal.id))
    return false
  }
  // ... ajoute un MealSummary à la liste puis sauvegarde (ApplicationSettings)
}
```

</details>

<details>
<summary>📤 <code>recipe-detail.component.ts</code> : partage</summary>

```ts
import { shareText } from '@nativescript/social-share'

share(): void {
  const ingredients = this.meal.ingredients.map((i) => `- ${i.measure} ${i.name}`.trim()).join('\n')
  const text = `${this.meal.name}\n\nIngrédients :\n${ingredients}\n\n${this.meal.instructions}`
  shareText(text)
}
```

</details>

---

## 📸 Résultats

### Accueil

<table>
<tr>
<td align="center"><img src="images/cu2.png" width="260"/><br/><sub>Recette du jour + catégories</sub></td>
<td align="center"><img src="images/cu3.png" width="260"/><br/><sub>Liste de la catégorie</sub></td>
</tr>
</table>

### Détail et favoris

<table>
<tr>
<td align="center"><img src="images/cu4.png" width="260"/><br/><sub>Fiche recette</sub></td>
<td align="center"><img src="images/cu5.png" width="260"/><br/><sub>Ajoutée aux favoris (♥)</sub></td>
<td align="center"><img src="images/cu6.png" width="260"/><br/><sub>Onglet Favoris</sub></td>
</tr>
</table>

### Recherche

<table>
<tr>
<td align="center"><img src="images/cu7.png" width="260"/><br/><sub>Recherche « chicken »</sub></td>
</tr>
</table>

---

## 🧗 Difficultés rencontrées

| Problème | Cause | Solution |
|---|---|---|
| Spinner infini, listes vides alors que le réseau fonctionne | Les callbacks `HttpClient` et les `BehaviorSubject` ne déclenchent pas la détection de changements Angular dans ce setup NativeScript | `ChangeDetectorRef.detectChanges()` dans chaque `subscribe` |
| Onglet Favoris vide après ajout d'un favori | Même cause (le `BehaviorSubject`) | `detectChanges()` dans l'abonnement à `favorites$` |
| « Chicken · Null » affiché | L'API renvoie parfois `null` / `Unknown` | Getter qui filtre les valeurs vides |
| Textes en majuscules initiales | Thème NativeScript | `Label { text-transform: none; }` |
| Bouton « Une autre idée » gris et laid | Classe en collision avec le thème | Classes renommées (`btn-alt`, `btn-main`) |

> [!TIP]
> Un `timeout(15000)` sur chaque appel évite un spinner infini si le réseau est coupé : l'utilisateur voit un message d'erreur.

## 🧠 Concepts appliqués

- **Navigation par onglets** avec `TabView` et un `page-router-outlet` par onglet
- **Modules paresseux** (lazy loading) : `HomeModule`, `SearchModule`, `FavorisModule`
- **Service + RxJS** : `HttpClient`, `pipe`, `map`, `catchError`, `timeout`, `BehaviorSubject`
- **Composants réutilisables** : `RecipeCard`, `RecipeDetail` dans un `SharedModule`
- **Persistance locale** avec `ApplicationSettings`
- **Plugin du marché NativeScript** : `@nativescript/social-share`

## ✅ Conclusion

Cuisto remplit toutes les exigences du laboratoire : **3 onglets + une page de détail**, **accès à une API REST**, **un plugin de market.nativescript.org** et un design soigné. Le point le plus instructif a été la détection de changements Angular dans NativeScript, qui demande de rafraîchir la vue manuellement après les opérations asynchrones.

<div align="center">

🍽️ *Bon appétit !* · Walid Lahsaien · `300156615`

</div>
