# 🚗 CarCare — Projet final

| | |
|---|---|
| **Étudiant** | Madjid Bouamara |
| **Matricule** | 300157424 |
| **Cours** | INF1083 — Développement d'applications |
| **Laboratoire** | 7.Projects |
| **Application** | **CarCare** |
| **Projet** | [`B300157424`](B300157424) |

---

## 📱 Résumé

**CarCare** est une application mobile qui aide à **entretenir ses voitures**. On ajoute ses véhicules (en décodant leur numéro **VIN** grâce à une API), on note chaque entretien (vidange, pneus, freins, carburant…) avec son kilométrage et son coût, et l'application :

- rappelle quand faire la **prochaine vidange**, et affiche une **alerte rouge** si elle est en retard ;
- calcule les **dépenses** totales, par type et par véhicule, avec un graphique ;
- **sauvegarde** toutes les données dans le téléphone : elles restent après la fermeture de l'application.

---

## 🫵 L'application

| Tableau de bord | Mes véhicules | Entretiens | Dépenses | Menu |
|---|---|---|---|---|
| ![](images/1-tableau-de-bord.png) | ![](images/2-mes-vehicules.png) | ![](images/3-entretiens.png) | ![](images/4-depenses.png) | ![](images/5-menu.png) |

**Appel à l'API** : décodage du VIN `2T1BURHE0JC034461`. La console affiche la réponse `{"marque":"TOYOTA","modele":"Corolla","annee":2018}`.

![API VIN](images/6-api-vin-console.png)

---

## 🎨 Design et navigation

```text
                    ┌──────────────────────────┐
                    │  ☰  Menu latéral          │
                    │  🚗 CarCare               │
                    │  Garage de Madjid         │
                    └────────────┬─────────────┘
        ┌──────────────┬─────────┼────────────┬──────────────┐
        ▼              ▼         ▼            ▼              ▼
 ┌────────────┐ ┌────────────┐ ┌───────────┐ ┌───────────┐ ┌────────────┐
 │ Tableau de │ │   Mes      │ │Entretiens │ │ Dépenses  │ │ Paramètres │
 │    bord    │ │ véhicules  │ │           │ │           │ │            │
 │ stats      │ │ VIN (API)  │ │ véhicule  │ │ total     │ │ nom        │
 │ vidanges   │ │ marque →   │ │ type      │ │ barres    │ │ intervalle │
 │ derniers   │ │ modèles    │ │ km, coût  │ │ par type  │ │ devise     │
 │ entretiens │ │ (API)      │ │ historique│ │ par auto  │ │ effacer    │
 └────────────┘ └────────────┘ └───────────┘ └───────────┘ └────────────┘
                        │             │
                        └──────┬──────┘
                               ▼
                 CarCareService (ApplicationSettings)
```

Couleurs : bleu marine `#1e3a5f` (barre de titre, boutons), jaune `#ffc107` (boutons qui appellent l'API, barres du graphique), rouge pour les alertes et les suppressions.

---

## 🧱 Partie technique

### Patron (template)

```powershell
ns create B300157424 --template @nativescript/template-drawer-navigation-ng
```

**`@nativescript/template-drawer-navigation-ng`** : application Angular avec un **menu latéral** (tiroir). J'ai supprimé les pages d'exemple (Browse, Search, Featured, Settings) et créé mes propres pages.

### Plugins et modules

| Plugin / module | Version | Utilisation dans CarCare |
|---|---|---|
| `nativescript-ui-sidedrawer` | 15.2 | Le menu latéral `RadSideDrawer` (☰) |
| `@nativescript/theme` | 3.1 | Thème de base (classes `nt-drawer`, `action-bar`…) |
| `@nativescript/angular` → `NativeScriptHttpClientModule` | 22.0 | `HttpClient` pour appeler l'API |
| `@nativescript/angular` → `NativeScriptFormsModule` | 22.0 | `[(ngModel)]` sur les champs de saisie |
| `@nativescript/core` → `ApplicationSettings` | 9.1 | Sauvegarde locale des données (base de données du téléphone) |
| `@nativescript/core` → `Dialogs` | 9.1 | Fenêtre de confirmation avant une suppression |
| `rxjs` | 7.8 | `Observable`, `map`, `catchError` pour les réponses de l'API |

### Les pages (5)

| Page | Route | Contenu |
|---|---|---|
| Tableau de bord | `/home` | Statistiques, prochaine vidange de chaque véhicule (alerte si en retard), 3 derniers entretiens |
| Mes véhicules | `/vehicules` | Ajout par **VIN (API)** ou par **marque → liste des modèles (API)**, liste du garage, suppression |
| Entretiens | `/entretiens` | Choix du véhicule et du type (`ListPicker`), kilométrage, coût, note, historique |
| Dépenses | `/depenses` | Total, moyenne, graphique en barres par type, total par véhicule |
| Paramètres | `/parametres` | Nom du propriétaire, intervalle entre vidanges, devise, effacer les données |

Chaque page est un **module chargé à la demande** (lazy loading) :

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', loadChildren: () => import('~/app/home/home.module').then((m) => m.HomeModule) },
  { path: 'vehicules', loadChildren: () => import('~/app/vehicules/vehicules.module').then((m) => m.VehiculesModule) },
  { path: 'entretiens', loadChildren: () => import('~/app/entretiens/entretiens.module').then((m) => m.EntretiensModule) },
  { path: 'depenses', loadChildren: () => import('~/app/depenses/depenses.module').then((m) => m.DepensesModule) },
  { path: 'parametres', loadChildren: () => import('~/app/parametres/parametres.module').then((m) => m.ParametresModule) },
]
```

### Structure

```text
B300157424/src/
├── _app-common.scss               → styles CarCare (cartes, boutons, couleurs)
└── app/
    ├── app.component.html/.ts     → menu latéral (RadSideDrawer)
    ├── app.module.ts              → HttpClient + SideDrawer
    ├── app-routing.module.ts      → les 5 routes
    ├── shared/
    │   ├── modeles.ts             → Vehicule, Entretien, Parametres
    │   ├── carcare.service.ts     → données + sauvegarde locale
    │   └── vpic.service.ts        → appels à l'API vPIC
    ├── home/                      → Tableau de bord
    ├── vehicules/                 → Mes véhicules
    ├── entretiens/                → Entretiens
    ├── depenses/                  → Dépenses
    └── parametres/                → Paramètres
```

---

## 🌐 Accès aux données

### 1. API REST : vPIC de la NHTSA

L'API publique **vPIC** de la NHTSA (l'agence américaine de sécurité routière) contient les véhicules vendus en Amérique du Nord. Elle est gratuite et ne demande **aucune clé**.

| Requête | URL |
|---|---|
| Décoder un VIN | `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/{vin}?format=json` |
| Modèles d'une marque | `https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMake/{marque}?format=json` |

```typescript
decoderVin(vin: string): Observable<VinDecode> {
  const url = `${this.api}DecodeVinValues/${encodeURIComponent(vin.trim())}?format=json`
  return this.http.get<any>(url).pipe(
    map((rep) => rep.Results[0]),
    map((r) => {
      if (!r.Make) {
        throw new Error('VIN inconnu')
      }
      return { marque: r.Make, modele: r.Model, annee: parseInt(r.ModelYear, 10) || 0 }
    }),
    catchError(() => throwError(() => 'VIN invalide ou introuvable')),
  )
}
```

### 2. Base de données locale : ApplicationSettings

Les véhicules, les entretiens et les paramètres sont enregistrés en **JSON** dans le stockage du téléphone :

```typescript
private sauver(): void {
  ApplicationSettings.setString(CLE_VEHICULES, JSON.stringify(this.vehicules))
  ApplicationSettings.setString(CLE_ENTRETIENS, JSON.stringify(this.entretiens))
  ApplicationSettings.setString(CLE_PARAMETRES, JSON.stringify(this.parametres))
}
```

Au démarrage, le service relit ces données : rien n'est perdu quand on ferme l'application.

### 3. Logique métier : la prochaine vidange

```typescript
// Prochaine vidange = dernière vidange (ou km à l'ajout) + intervalle (5000 km par défaut)
prochaineVidange(v: Vehicule): number {
  const vidanges = this.entretiensDe(v.id).filter((e) => e.type === 'Vidange')
  const base = vidanges.length ? Math.max(...vidanges.map((e) => e.km)) : v.km
  return base + this.parametres.intervalleVidange
}
```

Si le kilométrage actuel dépasse la prochaine vidange, le tableau de bord affiche **⚠️ Vidange en retard** en rouge.

---

## ▶️ Exécuter le projet

```powershell
cd 7.Projects\300157424\B300157424
npm install
ns run android
```

Prérequis : Node.js, NativeScript CLI 9, JDK 17, Android Studio avec un émulateur.

**Pour tester l'API :** dans « Mes véhicules », tapez le VIN `2T1BURHE0JC034461` puis touchez « Décoder le VIN (API) ».

---

## 💡 Problèmes rencontrés

| Problème | Solution |
|---|---|
| Les réponses de l'API arrivaient, mais l'écran ne se mettait pas à jour. | Mise à jour dans `NgZone.run()` puis `ChangeDetectorRef.detectChanges()`. |
| Erreur `TS2345` dans le template sur `(itemTap)` : Angular attend un `Event` HTML. | Le paramètre de `choisirModele()` est reçu en `any` (c'est un `ItemEventData` NativeScript). |
| L'API renvoie des modèles en double. | `Array.from(new Set(modeles)).sort()` dans le service. |
| Le titre de la barre était illisible (bleu sur bleu). | Couleur blanche forcée sur `.action-bar-title`. |

---

## ✅ Conclusion

CarCare réunit ce que j'ai appris pendant la session : les **composants** et le **routage** Angular, les **formulaires** (`ngModel`), **RxJS** et `HttpClient` pour l'API, la **navigation** par menu latéral de NativeScript et le **stockage local**. Pour une prochaine version, on pourrait ajouter des rappels par notification avant la vidange, la photo du véhicule avec la caméra, et une synchronisation en ligne des données.
