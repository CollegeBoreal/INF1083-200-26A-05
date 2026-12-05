# 🚗 Where to? — ReactiveForms avec NativeScript Angular

**Étudiant :** Tarek Akli  
**Matricule :** 300155086  
**Programme :** TSIQ — Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  

---

## 🎯 Objectif

L'objectif de ce laboratoire est de comprendre le fonctionnement
des formulaires réactifs (ReactiveForms) avec Angular et NativeScript.

Le laboratoire demande de créer un formulaire contenant au minimum :

- Un champ Email ;
- Un champ Username ;
- Un bouton permettant de soumettre le formulaire ;
- L'affichage du courriel et du nom d'utilisateur dans la console.

Pour aller plus loin, j'ai décidé de développer une application
mobile de réservation de trajets inspirée d'Uber, appelée **Where to?**.

J'ai également intégré une carte interactive, un système de recherche
d'adresses, un calcul d'itinéraire et une estimation du prix du trajet.

---

## 📱 Projet réalisé

Le projet NativeScript utilisé est :

`B300155086`

Il se trouve dans :

`4.Forms/300155086/B300155086`

L'application est développée avec NativeScript, Angular et TypeScript.

J'ai choisi une interface moderne avec un thème sombre et des éléments
verts afin de rendre l'application simple et agréable à utiliser.

---

## 🏗️ Création du projet

Pour créer mon projet NativeScript Angular, j'ai utilisé la commande :

```bash
ns create B300155086 --template @nativescript/template-blank-ng
```

Ensuite, j'ai accédé au dossier du projet :

```bash
cd B300155086
```

Puis, j'ai ouvert le projet dans Visual Studio Code :

```bash
code .
```

---

## 🧮 ReactiveForms

Pour gérer mon formulaire, j'utilise les éléments suivants d'Angular :

- FormBuilder
- FormGroup
- ReactiveFormsModule
- Validators

Ces éléments sont importés depuis :

```typescript
@angular/forms
```

Le FormGroup représente l'ensemble du formulaire.

Le FormBuilder permet de créer et d'organiser les différents champs.

Validators.required permet de rendre un champ obligatoire.

Validators.email permet de vérifier que l'adresse courriel
respecte un format valide.

---

## 📝 Formulaire Where to?

Au lieu de créer uniquement les deux champs demandés dans le
laboratoire, j'ai développé un formulaire de réservation de trajet
plus complet.

Le formulaire contient :

- 📧 Email
- 👤 Username
- 📍 Pickup Location
- 🏁 Destination
- 🚗 Car Type

Les champs sont reliés au FormGroup avec formControlName.

Par exemple :

```html
<TextField
  formControlName="email"
  hint="Enter your email"
  keyboardType="email">
</TextField>

<TextField
  formControlName="username"
  hint="Enter your username">
</TextField>
```

---

## 👤 Interface principale

La première partie de l'application permet à l'utilisateur
d'entrer ses informations personnelles et de consulter la carte.

<p align="center">
  <img src="images/01-home.png" width="320">
</p>

<p align="center">
  <i>Figure 1 — Interface principale de Where to?</i>
</p>

Cette partie contient notamment les deux champs demandés
dans le laboratoire :

- Email
- Username

J'ai également ajouté une carte interactive et une interface
personnalisée pour la réservation de trajets.

---

## 🗺️ Intégration de Mapbox

Pour rendre mon application plus réaliste, j'ai intégré Mapbox.

J'ai installé le plugin NativeScript avec la commande :

```bash
ns plugin add @nativescript-community/ui-mapbox
```

Mapbox permet d'afficher une carte interactive directement
dans l'application.

J'ai utilisé un style sombre pour que la carte corresponde
aux couleurs de mon interface.

L'utilisateur peut également déplacer la carte et effectuer
un zoom.

---

## 🔍 Recherche automatique des adresses

J'ai intégré le service Mapbox Search Box API pour permettre
à l'utilisateur de rechercher une adresse.

Lorsque l'utilisateur commence à écrire une adresse,
l'application affiche automatiquement des suggestions.

<p align="center">
  <img src="images/02-search.png" width="320">
</p>

<p align="center">
  <i>Figure 2 — Recherche automatique des adresses.</i>
</p>

L'utilisateur peut sélectionner une suggestion pour définir :

- Le point de départ ;
- La destination.

L'application récupère ensuite les coordonnées géographiques
des adresses sélectionnées.

---

## 📍 Calcul et affichage de l'itinéraire

Pour calculer le trajet entre le point de départ et la destination,
j'ai utilisé Mapbox Directions API.

Lorsque l'utilisateur appuie sur le bouton :

`FIND ROUTE`

L'application calcule et affiche :

- L'itinéraire sur la carte ;
- La distance en kilomètres ;
- La durée estimée du trajet ;
- Le prix estimé de la réservation.

<p align="center">
  <img src="images/03-route.png" width="320">
</p>

<p align="center">
  <i>Figure 3 — Affichage de l'itinéraire sur la carte.</i>
</p>

J'ai également personnalisé les marqueurs de la carte :

- 🟢 Un cercle vert pour le point de départ ;
- ⬜ Un carré blanc pour la destination ;
- Une ligne verte pour représenter l'itinéraire.

La carte se repositionne automatiquement afin d'afficher
le trajet.

---

## 🚘 Choix du véhicule

Pour rendre l'application plus complète, j'ai ajouté trois
catégories de véhicules.

| Véhicule | Description |
|----------|-------------|
| Economy | Trajet économique |
| Comfort | Trajet avec plus de confort |
| Premium | Trajet haut de gamme |

<p align="center">
  <img src="images/04-vehicles.png" width="320">
</p>

<p align="center">
  <i>Figure 4 — Sélection du véhicule et estimation du prix.</i>
</p>

Chaque catégorie possède :

- Une image du véhicule ;
- Un nom ;
- Une description ;
- Un prix estimé.

Le prix est calculé en fonction de la distance du trajet
et du type de véhicule sélectionné.

Lorsque l'utilisateur change de véhicule, le prix est
automatiquement mis à jour.

---

## ⚙️ Configuration du FormGroup

Le formulaire est créé avec FormBuilder.

Voici un extrait simplifié des champs utilisés :

```typescript
this.bookingForm = this.formBuilder.group({
  email: ['', [Validators.required, Validators.email]],
  username: ['', Validators.required],
  pickup: ['', Validators.required],
  destination: ['', Validators.required],
  carType: ['Economy']
});
```

Chaque champ de l'interface correspond à une valeur
du formulaire Angular.

Les deux champs principaux demandés dans le laboratoire sont :

```typescript
email: ['', [Validators.required, Validators.email]],
username: ['', Validators.required],
```

J'ai ajouté Validators.email pour vérifier que l'utilisateur
entre une adresse courriel valide.

---

## 🖱️ Soumission du formulaire

Lorsque l'utilisateur appuie sur le bouton :

`CONFIRM RIDE`

L'événement Angular suivant est déclenché :

```html
(tap)="onBookRide()"
```

La méthode onBookRide() permet de vérifier le formulaire
et de récupérer les informations saisies par l'utilisateur.

Voici un extrait simplifié de la récupération des deux
champs demandés :

```typescript
console.log('Email: ' + this.bookingForm.value.email);
console.log('Username: ' + this.bookingForm.value.username);
```

L'application affiche également dans la console :

- Le point de départ ;
- La destination ;
- Le véhicule sélectionné ;
- Le prix estimé ;
- La distance ;
- La durée du trajet.

Si les informations obligatoires ne sont pas correctement
remplies, la réservation n'est pas confirmée.

---

## ✅ Confirmation de réservation

Après la validation du formulaire, j'ai ajouté une fenêtre
de confirmation personnalisée.

<p align="center">
  <img src="images/05-confirmation.png" width="320">
</p>

<p align="center">
  <i>Figure 5 — Confirmation de réservation du trajet.</i>
</p>

Cette fenêtre affiche :

- Ride confirmed ;
- L'adresse de départ ;
- L'adresse de destination ;
- Le véhicule sélectionné ;
- La distance ;
- La durée ;
- Le prix total estimé.

Le bouton DONE permet de fermer la fenêtre de confirmation
et de revenir à l'application.

---

## 💻 Résultat dans la console

Le laboratoire demande spécifiquement :

> L'exercice est d'afficher le courriel et l'utilisateur
> dans la console.

Après avoir rempli le formulaire et appuyé sur CONFIRM RIDE,
les informations sont affichées dans la console.

Exemple de résultat :

```text
Email: student@example.com
Username: Student
Pickup: 77 Pembroke Street
Destination: 105b Pitt Avenue
Vehicle: Economy
Estimated price: $21.89
Distance: 11.92 km
Duration: 26 min
```

<p align="center">
  <img src="images/06-console.png" width="800">
</p>

<p align="center">
  <i>Figure 6 — Valeurs du ReactiveForm affichées dans la console.</i>
</p>

Cette capture confirme que les champs Email et Username
sont correctement récupérés et affichés dans la console,
conformément aux exigences du laboratoire.

---

## 🔐 Configuration et sécurité de Mapbox

Pour utiliser Mapbox, l'application nécessite un jeton d'accès.

J'ai séparé le jeton de configuration du reste du code
afin d'éviter de le publier sur GitHub.

Le fichier de configuration se trouve dans :

`src/config/mapbox.config.ts`

Ce fichier est exclu de Git avec le fichier .gitignore.

```gitignore
src/config/mapbox.config.ts
.env
.env.*
```

Un fichier d'exemple est disponible :

`src/config/mapbox.config.example.ts`

Pour configurer Mapbox, il faut copier ce fichier :

```powershell
Copy-Item src/config/mapbox.config.example.ts src/config/mapbox.config.ts
```

Puis ajouter son propre jeton public Mapbox :

```typescript
export const MAPBOX_TOKEN = 'YOUR_PUBLIC_MAPBOX_TOKEN';
```

Si nécessaire, le jeton de téléchargement du SDK Android
doit également être configuré :

```powershell
$env:MAPBOX_DOWNLOADS_TOKEN = "YOUR_DOWNLOADS_TOKEN"
```

Les jetons secrets ne doivent jamais être publiés sur GitHub.

---

## 📲 Test sur Android

L'application a été testée sur un émulateur Android
avec Android Studio.

Pour vérifier que l'émulateur est connecté, j'ai utilisé :

```bash
adb devices
```

Pour compiler et exécuter l'application, j'ai utilisé :

```bash
ns run android
```

L'application a été compilée et installée sur l'émulateur.

J'ai testé les fonctionnalités suivantes :

- La validation du formulaire ;
- La recherche des adresses ;
- L'affichage de l'itinéraire ;
- Le calcul du prix ;
- La sélection du véhicule ;
- La confirmation de réservation ;
- L'affichage des informations dans la console.

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|-------------|-------------|
| NativeScript | Développement mobile |
| Angular | Structure de l'application |
| TypeScript | Logique de programmation |
| HTML | Interface utilisateur |
| CSS | Design et personnalisation |
| ReactiveForms | Gestion du formulaire |
| Mapbox | Carte interactive |
| Search Box API | Recherche des adresses |
| Directions API | Calcul des itinéraires |
| Android Studio | Émulateur Android |
| Visual Studio Code | Écriture du code |
| Git et GitHub | Gestion du projet |

---

## 📂 Structure du travail

```text
300155086/
├── README.md
├── images/
│   ├── 01-home.png
│   ├── 02-search.png
│   ├── 03-route.png
│   ├── 04-vehicles.png
│   ├── 05-confirmation.png
│   └── 06-console.png
│
└── B300155086/
    ├── App_Resources/
    ├── src/
    │   ├── app/
    │   │   └── home/
    │   │       ├── home.component.ts
    │   │       ├── home.component.html
    │   │       └── home.component.css
    │   ├── assets/
    │   │   └── images/
    │   │       ├── economy.jpg
    │   │       ├── comfort.jpg
    │   │       ├── premium.jpg
    │   │       ├── pickup.png
    │   │       └── destination.png
    │   └── config/
    │       └── mapbox.config.example.ts
    ├── .gitignore
    ├── package.json
    └── nativescript.config.ts
```

---

## ✅ Travail réalisé

Dans ce laboratoire, j'ai :

- [x] Utilisé NativeScript avec Angular.
- [x] Utilisé les ReactiveForms.
- [x] Utilisé FormBuilder et FormGroup.
- [x] Utilisé Validators.required.
- [x] Utilisé Validators.email.
- [x] Créé le champ Email.
- [x] Créé le champ Username.
- [x] Relié les champs avec formControlName.
- [x] Utilisé l'événement (tap).
- [x] Affiché Email dans la console.
- [x] Affiché Username dans la console.
- [x] Créé une interface personnalisée.
- [x] Intégré une carte interactive Mapbox.
- [x] Ajouté la recherche automatique des adresses.
- [x] Ajouté le calcul des itinéraires.
- [x] Personnalisé les marqueurs de la carte.
- [x] Ajouté trois catégories de véhicules.
- [x] Ajouté une estimation dynamique du prix.
- [x] Créé une fenêtre de confirmation.
- [x] Exclu le fichier de configuration privé de Git.
- [x] Testé l'application sur un émulateur Android.
- [x] Vérifié les résultats dans la console.

---

## 📝 Conclusion

Ce laboratoire m'a permis de mieux comprendre le fonctionnement
des ReactiveForms avec Angular et NativeScript.

J'ai appris à créer un formulaire avec FormBuilder et FormGroup,
à connecter les champs de l'interface avec formControlName
et à récupérer leurs valeurs lors d'un événement.

J'ai également voulu aller plus loin que les exigences du
laboratoire en développant une application de réservation
de trajets inspirée d'Uber.

Grâce à ce projet, j'ai découvert comment intégrer une API
dans une application mobile, afficher une carte interactive,
rechercher des adresses et calculer un itinéraire.

Le test final confirme que le courriel et le nom d'utilisateur
sont correctement affichés dans la console, comme demandé
dans le laboratoire.

---

<p align="center">
  <b>🚗 WHERE TO?</b>
  <br>
  Your city. Your ride.
  <br><br>
  Tarek Akli — 300155086
  <br>
  INF1083 — Forms | Collège Boréal
</p>