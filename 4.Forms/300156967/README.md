# 300156967 — Formulaire d’inscription Android

**Étudiante :** Malika Haddadi  
**Matricule :** 300156967  
**Projet :** `B300156967`

## But du laboratoire

Ce laboratoire présente la création d’un formulaire d’inscription avec NativeScript et Angular. Les formulaires réactifs d’Angular permettent de gérer la saisie du courriel et du nom d’utilisateur, puis de transmettre les valeurs à la console lors de la soumission.

Au départ, les deux champs sont vides et le bouton **Sign up** est désactivé. Il devient accessible dès que les deux champs sont remplis. Après la soumission, un encadré reprend les valeurs saisies.

## Création et lancement du projet

Créer le projet à partir du modèle Angular de NativeScript, puis ouvrir son dossier dans Visual Studio Code.

```bash
ns create B300156967 --template @nativescript/template-blank-ng
cd B300156967
code .
```

Pour lancer l’application sur Android depuis le dossier du projet, utiliser la commande suivante.

```bash
ns run android
```

## Fichiers utilisés

| Fichier | Contenu |
|---|---|
| `src/app/home/home.component.html` | Champs de saisie, bouton et encadré de confirmation |
| `src/app/home/home.component.ts` | Initialisation du formulaire, validation et traitement de la soumission |
| `src/app.css` | Présentation de l’écran et états visuels du bouton |

## Interface du formulaire

L’attribut `[formGroup]` relie l’interface au formulaire Angular. Chaque champ est associé à son contrôle avec `formControlName`. La propriété `signUpForm.valid` détermine si le bouton est actif.

```xml
<StackLayout [formGroup]="signUpForm" class="page">
  <Label text="Courriel"></Label>
  <TextField
    formControlName="email"
    hint="Email"
    keyboardType="email"
    autocapitalizationType="none"
    class="champ">
  </TextField>

  <Label text="Nom d’utilisateur"></Label>
  <TextField
    formControlName="username"
    hint="Username"
    autocapitalizationType="none"
    class="champ">
  </TextField>

  <Button
    text="Sign up"
    [isEnabled]="signUpForm.valid"
    (tap)="onButtonTap()"
    class="bouton">
  </Button>

  <StackLayout *ngIf="submitted as result">
    <Label text="Valeurs affichées dans la console"></Label>
    <Label [text]="'Courriel : ' + result.email"></Label>
    <Label [text]="'Utilisateur : ' + result.username"></Label>
  </StackLayout>
</StackLayout>
```

## Validation et traitement des données

Le formulaire comporte deux contrôles initialement vides. La règle `Validators.required` exige une valeur dans chacun des champs. Après la soumission, les valeurs sont conservées pour l’affichage et envoyées à la console sous forme de JSON.

```typescript
import { OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export class HomeComponent implements OnInit {
  signUpForm!: FormGroup;
  submitted: { email: string; username: string } | null = null;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.nonNullable.group({
      email: ['', Validators.required],
      username: ['', Validators.required],
    });
  }

  onButtonTap(): void {
    if (this.signUpForm.invalid) {
      return;
    }

    this.submitted = this.signUpForm.getRawValue();
    console.log(JSON.stringify(this.submitted));
  }
}
```

Dans un composant Angular *standalone*, ajouter `NativeScriptFormsModule`, `ReactiveFormsModule` et `NgIf` aux imports du composant pour utiliser les champs NativeScript, les directives du formulaire réactif et l’affichage conditionnel.

## Aperçu du résultat

| Formulaire vide | Exemple après soumission |
|---|---|
| <img src="images/formulaire-vide.png" alt="Formulaire vide avec le bouton désactivé" width="280"> | <img src="images/formulaire.png" alt="Illustration du formulaire rempli pour Malika" width="280"> |

### Vérification dans la console Android

La commande suivante filtre les messages JavaScript de l’application.

```bash
adb logcat -s JS
```

Exemple de sortie avec le courriel fictif utilisé dans les illustrations.

```text
JS: CONSOLE LOG: {"email":"malika@example.com","username":"malika300156967"}
```

<img src="images/console.png" alt="Illustration du résultat affiché dans la console Android" width="700">

## Dépannage

| Symptôme | Vérification à effectuer |
|---|---|
| `ENOSPC` pendant la création du projet | Vérifier l’espace libre sur le disque. Si nécessaire, rediriger le cache npm et les fichiers temporaires vers un autre lecteur avec `npm_config_cache` et `TEMP`. |
| `gradlew.bat` introuvable pendant la compilation | Vérifier la présence du script Gradle et l’effet de `NoDefaultCurrentDirectoryInExePath` dans la session Windows. |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Vérifier si une application déjà installée utilise le même identifiant avec une autre signature. Utiliser un identifiant propre au projet, par exemple `org.nativescript.forms.B300156967`. |
