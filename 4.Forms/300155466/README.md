# 🧮 Laboratoire 4 – Forms

## Informations personnelles

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083-200-26A-05
- **Technologies :** NativeScript et Angular
- **Projet :** B300155466

## 🎯 Objectif du laboratoire

L'objectif de ce laboratoire est de comprendre les layouts de NativeScript et les formulaires réactifs d'Angular (ReactiveForms).

L'application permet de saisir un courriel et un nom d'utilisateur, puis d'afficher les données du formulaire dans la console.

## 1. Vérification de l'environnement

J'ai vérifié l'installation de NativeScript et la configuration de l'environnement Android avec PowerShell.

```powershell
ns.cmd --version
ns.cmd doctor android
```

<img src="images/01-environnement.png" width="600">

## 2. Création du projet NativeScript

J'ai créé un projet Angular en utilisant le template Blank.

```powershell
ns.cmd create B300155466 --template @nativescript/template-blank-ng
cd B300155466
code .
```

<img src="images/creation-projet%20%283%29.png" width="600">

## 3. Création du formulaire HTML

Dans le fichier `src/app/home/home.component.html`, j'ai utilisé un StackLayout contenant :

- Un champ Email.
- Un champ Username.
- Un bouton Sign up.

```html
<StackLayout [formGroup]="signUpForm">
    <TextField
        formControlName="email"
        hint="Email"
        keyboardType="email">
    </TextField>

    <TextField
        formControlName="username"
        hint="Username">
    </TextField>

    <Button
        text="Sign up"
        (tap)="onButtonTap()">
    </Button>
</StackLayout>
```

<img src="images/03-formulaire-html.png" width="600">

## 4. Configuration des ReactiveForms

J'ai utilisé FormBuilder, FormGroup et Validators pour gérer les données du formulaire.

```typescript
signUpForm!: FormGroup;

constructor(private formBuilder: FormBuilder) {}

ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
        email: ['', Validators.required],
        username: ['', Validators.required],
    });
}

onButtonTap() {
    console.log(JSON.stringify(this.signUpForm.value));
}
```

La méthode `onButtonTap()` permet d'afficher les données du formulaire dans la console au format JSON.

<img src="images/04-reactive-forms.png" width="600">

## 5. Code source

Le code source du projet est disponible dans le dossier :

📁 [B300155466](./B300155466)

### Fichiers principaux

- [home.component.html](./B300155466/src/app/home/home.component.html)
- [home.component.ts](./B300155466/src/app/home/home.component.ts)
- [package.json](./B300155466/package.json)
- [nativescript.config.ts](./B300155466/nativescript.config.ts)
- [tsconfig.json](./B300155466/tsconfig.json)

### Structure du projet

```text
300155466/
├── README.md
├── images/
└── B300155466/
    ├── App_Resources/
    ├── src/
    │   └── app/
    │       └── home/
    │           ├── home.component.html
    │           └── home.component.ts
    ├── package.json
    ├── nativescript.config.ts
    ├── tsconfig.json
    └── webpack.config.js
```

## 6. Installation et exécution du projet

### Prérequis

- Node.js et npm
- NativeScript CLI
- Android SDK et JDK
- Émulateur Android

### Récupération du projet

```powershell
git clone https://github.com/CollegeBoreal/INF1083-200-26A-05.git
cd INF1083-200-26A-05/4.Forms/300155466/B300155466
```

### Installation des dépendances

```powershell
npm.cmd install
```

### Compilation Android

```powershell
ns.cmd build android
```

### Exécution de l'application

```powershell
ns.cmd run android
```

Les commandes `.cmd` sont utilisées sous Windows PowerShell pour éviter le blocage des scripts PowerShell.

## 7. Vérification de la compilation

La compilation et l'installation de l'application sur l'émulateur Android ont réussi.

Le terminal affiche les messages suivants :

- Compiled successfully.
- Project successfully prepared (android).
- Successfully installed on device.

<img src="images/compilation-reussie.png" width="600">

## 8. Affichage du formulaire sur Android

L'application affiche les champs Email et Username ainsi que le bouton Sign up.

<img src="images/06-formulaire-android%20%282%29.png" width="300">

## 9. Résultat attendu

Après la saisie des informations et un clic sur Sign up, le résultat attendu dans la console est :

```json
{
    "email": "hana@example.com",
    "username": "hana"
}
```

La compilation et l'affichage de l'application ont été vérifiés. Le test de saisie et de soumission reste à confirmer.

## Conclusion

Ce laboratoire m'a permis de comprendre l'utilisation de StackLayout, des ReactiveForms, de FormBuilder et des événements avec Angular et NativeScript.

Le code source est publié sur GitHub avec les commandes nécessaires pour installer les dépendances, compiler et exécuter l'application.

## 📚 Références

- [Documentation NativeScript](https://docs.nativescript.org/)
- [Angular Reactive Forms](https://angular.dev/guide/forms/reactive-forms)
- [Cours INF1083 – Forms](https://github.com/CollegeBoreal/INF1083-200-26A-05/tree/main/4.Forms)
