# 300157374 — Formulaire d’inscription avec NativeScript et Angular

**Étudiant :** Yanis Nai Idir  
**Matricule :** 300157374  
**Projet :** `B300157374`

## Présentation

Ce laboratoire consiste à créer un écran d’inscription Android avec NativeScript et Angular. Le formulaire utilise **Reactive Forms** pour gérer deux champs obligatoires, le courriel et le nom d’utilisateur.

Le bouton **Sign up** s’active lorsque les deux champs sont remplis. Une fois le formulaire soumis, les valeurs sont affichées sous le bouton et transmises à la console au format JSON.

## Initialisation du projet

Le projet utilise le modèle Angular minimal de NativeScript. L’environnement Android Studio et le SDK Android servent à compiler et à lancer l’application sur Android.

```bash
ns create B300157374 --template @nativescript/template-blank-ng
cd B300157374
code .
```

## Lancement sur Android

Depuis le dossier du projet, exécuter la commande suivante.

```bash
ns run android
```

## Organisation du code

| Fichier | Fonction |
|---|---|
| `src/app/home/home.component.html` | Définit les champs de saisie, leur liaison au formulaire et le bouton d’inscription. |
| `src/app/home/home.component.ts` | Initialise le formulaire, applique les règles de validation et traite la soumission. |
| `src/app.css` | Définit la présentation des champs, du bouton et de l’encadré des résultats. |

### Structure du formulaire

Le conteneur utilise `[formGroup]` pour se connecter au formulaire Angular. Chaque `TextField` est associé à un contrôle par `formControlName`. L’état du bouton dépend de `signUpForm.valid`.

```xml
<StackLayout [formGroup]="signUpForm" class="page">
  <TextField
    formControlName="email"
    hint="Email"
    keyboardType="email"
    class="champ">
  </TextField>

  <TextField
    formControlName="username"
    hint="Username"
    class="champ">
  </TextField>

  <Button
    text="Sign up"
    (tap)="onButtonTap()"
    [isEnabled]="signUpForm.valid"
    class="bouton">
  </Button>
</StackLayout>
```

### Validation et soumission

`FormBuilder` initialise les deux contrôles avec des valeurs vides. La règle `Validators.required` vérifie que chaque champ contient une valeur. Lors de la soumission, `onButtonTap()` écrit le contenu du formulaire dans la console.

```typescript
export class HomeComponent implements OnInit {
  signUpForm!: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      email: ['', Validators.required],
      username: ['', Validators.required],
    });
  }

  onButtonTap(): void {
    console.log(JSON.stringify(this.signUpForm.value));
  }
}
```

Pour un composant Angular *standalone*, ajouter `NativeScriptFormsModule` et `ReactiveFormsModule` dans le tableau `imports` du composant afin de rendre disponibles les directives du formulaire.

## Résultats visuels

### Formulaire sur Android

| Avant la saisie | Après la soumission |
|---|---|
| <img src="images/formulaire-vide.png" alt="Formulaire vide avec le bouton désactivé" width="280"> | <img src="images/formulaire.png" alt="Illustration du formulaire rempli et des valeurs soumises" width="280"> |

### Affichage dans la console

La commande `adb logcat -s JS` permet de consulter les messages JavaScript de l’application. Voici un exemple de sortie avec un courriel fictif.

```text
JS: CONSOLE LOG: {"email":"yanis@example.com","username":"yanis300157374"}
```

<img src="images/console.png" alt="Illustration du courriel et du nom d’utilisateur dans la console" width="700">

## Dépannage

| Erreur ou symptôme | Piste de résolution |
|---|---|
| `ENOSPC` pendant `ns create` | Vérifier l’espace libre sur `C:`. Si nécessaire, rediriger le cache npm et les fichiers temporaires vers un autre disque avec `npm_config_cache` et `TEMP`. |
| `'gradlew.bat' is not recognized` pendant la compilation | Vérifier que le script Gradle est présent, puis vérifier si `NoDefaultCurrentDirectoryInExePath` affecte sa résolution dans la session utilisée. |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` lors de l’installation | Vérifier si une autre application installée partage le même identifiant avec une signature différente. Définir un identifiant propre au projet dans `nativescript.config.ts`, par exemple `org.nativescript.forms.B300157374`. |
