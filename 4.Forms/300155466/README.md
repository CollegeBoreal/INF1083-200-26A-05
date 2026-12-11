# 🧮 Laboratoire 4 – Forms

## Informations personnelles

- **Étudiante :** Hana Rekhila
- **Matricule :** 300155466
- **Cours :** INF1083-200-26A-05
- **Technologies :** NativeScript et Angular
- **Projet :** B300155466

## 🎯 Objectif du laboratoire

L'objectif de ce laboratoire est de comprendre les layouts de NativeScript et les formulaires réactifs d'Angular (ReactiveForms).

L'application permet de saisir un courriel et un nom d'utilisateur, puis de transmettre les valeurs du formulaire à la console.

## 1. Vérification de l'environnement

J'ai vérifié l'installation de NativeScript et la configuration de l'environnement Android avec PowerShell.

```powershell
ns.cmd --version
ns.cmd doctor android
```

NativeScript 9.1.2 est installé et aucun problème de configuration Android n'a été détecté.

<img src="images/01-environnement.png" width="600">

## 2. Création du projet NativeScript

J'ai créé un projet Angular en utilisant le template Blank.

```powershell
ns.cmd create B300155466 --template @nativescript/template-blank-ng
```

Ensuite, j'ai ouvert le projet dans Visual Studio Code.

```powershell
cd B300155466
code .
```

<img src="images/creation-projet%20%283%29.png" width="600">

## 3. Création du formulaire HTML

Dans le fichier `src/app/home/home.component.html`, j'ai remplacé le GridLayout par un StackLayout contenant :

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

Dans le fichier `home.component.ts`, j'ai utilisé FormBuilder, FormGroup et Validators pour gérer les données du formulaire.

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

La méthode `onButtonTap()` permet d'afficher les données saisies dans la console au format JSON.

<img src="images/04-reactive-forms.png" width="600">

## 5. Exécution sur Android

J'ai lancé l'application sur l'émulateur Android avec la commande suivante :

```powershell
ns.cmd run android
```

Après la correction des imports Angular, la compilation et la synchronisation de l'application ont réussi.

<img src="images/06-formulaire-android%20%282%29.png" width="300">

## 6. Résultat attendu

L'utilisateur saisit son courriel et son nom d'utilisateur, puis clique sur le bouton Sign up.

Exemple de résultat attendu dans la console :

```json
{
    "email": "hana@example.com",
    "username": "hana"
}
```

## Conclusion

Ce laboratoire m'a permis de comprendre l'utilisation de StackLayout, des ReactiveForms, de FormBuilder et de la gestion des événements avec Angular et NativeScript.

## 📚 Références

- [Documentation NativeScript](https://docs.nativescript.org/)
- [Angular Reactive Forms](https://angular.dev/guide/forms/reactive-forms)
- [Cours INF1083 – Forms](https://github.com/CollegeBoreal/INF1083-200-26A-05/tree/main/4.Forms)
