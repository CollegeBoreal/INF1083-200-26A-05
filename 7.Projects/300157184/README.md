# 🌍 AfriMarché

> Projet mobile — INF1083 · Collège Boréal
> 🆔 `300157184`

## 📝 Résumé

**AfriMarché** est une application mobile (Android / iOS) de commerce en ligne qui vend uniquement des **produits 100 % africains** :
épicerie (café d'Éthiopie, bissap du Sénégal, rooibos d'Afrique du Sud…), beauté (karité du Burkina Faso, huile d'argan du Maroc…),
artisanat (paniers Bolga, masques du Mali) et mode (tissu wax, kente, bijoux maasaïs).

L'utilisateur cherche un produit par nom ou par pays et filtre le catalogue par catégorie. Sur la fiche de chaque produit, il voit
le pays d'origine, les avis et les formats offerts. Il peut ajouter un produit à ses favoris ou le partager avec ses amis. Il ajoute
ensuite des articles au panier, modifie les quantités et passe sa commande ; une notification la confirme. Le catalogue est chargé depuis une **API** et les prix peuvent être convertis en monnaie africaine grâce à une **API de taux de change**. L'objectif est de soutenir
les artisans et les coopératives du continent africain en rendant leurs produits accessibles aux clients d'ici.

## 🎨 Design (maquette manuelle)

![images alt](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/a725ce99460804d3ea7c4295bb1192cccf94311e/7.Projects/300157184/images/maquette.svg)

| Onglet / page | Rôle |
|---|---|
| 1. **Accueil** | Barre de recherche, bannière « Nouveautés du Ghana », catégories en icônes (Épicerie, Beauté, Artisanat, Mode), grille de produits avec bouton **+** d'ajout rapide |
| ↳ *Fiche produit* | Grande photo, badge d'origine, avis (étoiles), description, choix du format et de la quantité, favori ♥, partage, bouton « Ajouter au panier » |
| 2. **Panier** | Articles choisis, boutons + / −, sous-total, livraison (gratuite dès 50 $), total, bouton « Commander » |
| 3. **Profil** | Nom et courriel, menu : Mes commandes, Adresse de livraison, Utiliser ma position, Nos artisans, Mes favoris |

**Style kente** : les couleurs viennent du tissu kente du Ghana, et une bande à motif kente sépare l'en-tête du contenu.

| Couleur | Code | Utilisation |
|---|---|---|
| Vert | `#1F4D3A` | En-têtes, prix, onglet actif |
| Or | `#E0A526` | Boutons principaux, bannière |
| Rouge | `#B23A2B` | Catégorie Épicerie, favoris |
| Crème | `#FFF8EC` | Fond des pages |

## 🖱️ Prototype cliquable (HTML · CSS · JavaScript)

Le dossier [`prototype/`](prototype/) contient un **prototype interactif** de l'application, qu'on ouvre dans un navigateur.
Il simule l'application dans un cadre de téléphone : on peut chercher un produit, filtrer par catégorie, ouvrir une fiche,
choisir un format, ajouter au panier, passer une commande et remplir son profil.

| Fichier | Rôle |
|---|---|
| `prototype/index.html` | Structure des 4 écrans (Accueil, Fiche produit, Panier, Profil) et barre d'onglets |
| `prototype/style.css` | Style kente (vert, or, rouge, crème), cadre du téléphone |
| `prototype/script.js` | Appels aux 2 API (fetch), catalogue, navigation, panier, conversion des devises, profil |

▶️ **Pour l'ouvrir :** double-clic sur `prototype/index.html`, ou dans VS Code, clic droit → *Reveal in File Explorer*, puis ouvrir avec le navigateur.

## 🌐 API utilisées

L'application récupère ses données sur internet avec **`fetch`** (requêtes HTTP GET, réponses en JSON). Elle utilise deux API.

### 1. API catalogue AfriMarché (notre propre API)

Le catalogue des produits n'est plus écrit dans le code. Il est publié sous forme de fichier JSON dans ce dépôt GitHub
([`api/produits.json`](api/produits.json)), et l'application le télécharge au démarrage.

| | |
|---|---|
| **URL** | `https://raw.githubusercontent.com/CollegeBoreal/INF1083-200-26A-05/main/7.Projects/300157184/api/produits.json` |
| **Méthode** | `GET` |
| **Réponse** | `{ "api", "version", "devise", "categories": [...], "produits": [...], "artisans": [...] }` |

Exemple d'un produit renvoyé par l'API :

```json
{
  "id": 2,
  "nom": "Fleurs de bissap",
  "pays": "Sénégal",
  "codePays": "SN",
  "categorie": "Épicerie",
  "emoji": "🌺",
  "note": 4,
  "avis": 31,
  "description": "Fleurs d'hibiscus séchées pour préparer le jus de bissap.",
  "formats": [ { "label": "200 g", "prix": 7.5 }, { "label": "500 g", "prix": 16 } ]
}
```

> Pour ajouter ou modifier un produit, il suffit de changer `api/produits.json` sur GitHub : l'application est mise à jour sans republier le code.

### 2. ExchangeRate-API — taux de change du jour

API publique, gratuite et **sans clé** : [open.er-api.com](https://www.exchangerate-api.com/docs/free).

| | |
|---|---|
| **URL** | `https://open.er-api.com/v6/latest/CAD` |
| **Méthode** | `GET` |
| **Réponse** | `{ "result": "success", "time_last_update_utc": "...", "rates": { "USD": 0.71, "EUR": 0.65, "XOF": 429.6, ... } }` |

Ce qu'elle permet dans l'app :
- la **fiche produit** affiche le prix dans la **monnaie du pays d'origine** (ex. « ≈ 3 222 FCFA au Sénégal », birr éthiopien, cedi ghanéen, dirham marocain…) ;
- le **panier** affiche le total converti dans la **devise choisie** dans le Profil (USD, EUR, FCFA, MAD, GHS).

Les taux sont fournis par [Rates By Exchange Rate API](https://www.exchangerate-api.com) (mention exigée par leurs conditions d'utilisation).

### Code de l'appel (`services/api-service.js`)

```js
export const API_TAUX = 'https://open.er-api.com/v6/latest/CAD';

export async function chargerTaux() {
  const reponse = await fetch(API_TAUX);
  if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`);
  const donnees = await reponse.json();
  return { taux: donnees.rates, date: donnees.time_last_update_utc };
}
```

### Si internet ne marche pas

- Un bandeau s'affiche sur l'Accueil : « ⚠️ API injoignable : catalogue local », avec un bouton **Réessayer**.
- L'application utilise la **dernière réponse enregistrée** (cache dans `ApplicationSettings`), sinon le catalogue local `services/catalogue-local.js`.
- Le menu **Profil → API utilisées** montre l'état de chaque API et l'heure des taux.

## 🧩 Patron (template)

| Template | Description |
|---|---|
| [`@nativescript/template-tab-navigation`](https://market.nativescript.org/plugins/@nativescript/template-tab-navigation) | Navigation par onglets (`TabView`) en **JavaScript**. Chaque onglet a son propre `Frame`, ce qui permet de naviguer vers la fiche produit à l'intérieur de l'onglet Accueil |

Création du projet :

```bash
ns create AfriMarche --template @nativescript/template-tab-navigation
```

## 💻 Langages

| Partie | Langage | Fichiers |
|---|---|---|
| Écrans (interface) | XML NativeScript (balises proches du HTML : `<Label>`, `<Button>`, `<StackLayout>`…) | `*.xml` |
| Logique | **JavaScript** (ES2020, modules `import` / `export`) | `*.js` |
| Style | CSS | `app.css` |

## 🔌 Plugins

| Plugin | Utilisation dans l'app |
|---|---|
| [`@nativescript/theme`](https://market.nativescript.org/plugins/@nativescript/theme) | Styles de base (marges, champs) |
| [`@nativescript/social-share`](https://market.nativescript.org/plugins/@nativescript/social-share) | Bouton de partage sur la fiche produit (SMS, WhatsApp, courriel…) |
| [`@nativescript/local-notifications`](https://market.nativescript.org/plugins/@nativescript/local-notifications) | Notification de confirmation après une commande |
| [`@nativescript/geolocation`](https://market.nativescript.org/plugins/@nativescript/geolocation) | Menu « Utiliser ma position » du Profil, pour l'adresse de livraison |

Installation :

```bash
ns plugin add @nativescript/social-share
ns plugin add @nativescript/local-notifications
ns plugin add @nativescript/geolocation
```

Modules du cœur utilisés : `fetch` (appels aux API), `ActivityIndicator` (chargement), `ApplicationSettings` (sauvegarde du panier, du profil et cache des API), `ObservableArray` (liaison de données),
`Repeater` + `WrapLayout` (grille de produits), `FormattedString`, `Dialogs`, la navigation avec `Frame`,
et un composant XML réutilisable (`components/kente.xml`) pour la bande kente.

## 🗂️ Structure

```
AfriMarche/
├── app/
│   ├── app.js / app.css / app-root.xml     # TabView à 3 onglets + style kente
│   ├── components/ kente.xml               # Bande décorative kente
│   ├── home/      home-page.xml / .js      # Onglet 1 : Accueil
│   ├── product/   product-page.xml / .js   # Fiche produit (navigation)
│   ├── cart/      cart-page.xml / .js      # Onglet 2 : Panier
│   ├── profile/   profile-page.xml / .js   # Onglet 3 : Profil
│   └── services/
│       ├── api-service.js                  # Appels aux 2 API (fetch), cache, conversion des devises
│       ├── catalogue-local.js              # Catalogue de secours si l'API est injoignable
│       └── store-service.js                # Produits, panier, favoris, commandes, devise
├── nativescript.config.ts                  # Configuration NativeScript (fichier standard du template)
├── package.json
└── jsconfig.json
```

## ▶️ Exécution

```bash
cd AfriMarche
npm install
ns run android     # ou : ns run ios
```

> Si le dossier `App_Resources` est absent, créer un projet avec `ns create` (template ci-dessus), puis y copier le dossier `app/` et le fichier `package.json`.

## 🖼️ Captures d'écran



<--
![images alt](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/76704e23ddba6bf4a4f00eff547d9250ec420534/7.Projects/300157184/images/Capture%20d%E2%80%99%C3%A9cran%202026-11-28%20165901.png)
![images alt](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/de25755e5565691e41b557763957010c382d7ac6/7.Projects/300157184/images/Capture%20d%E2%80%99%C3%A9cran%202026-11-28%20170152.png)
![images alt](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/e020679d67753ceb57882d6f4bb7c81a31e47a8c/7.Projects/300157184/images/Capture%20d%E2%80%99%C3%A9cran%202026-11-28%20170217.png)
![images alt](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/1c269ec4928dc42595d3a66a702ddc4f8c2f2b96/7.Projects/300157184/images/Capture%20d%E2%80%99%C3%A9cran%202026-11-28%20170336.png)
-->
