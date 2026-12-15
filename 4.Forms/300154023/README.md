# 🧮 Forms — INF1083

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Programme :** Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  

---

## 🎯 Objectif

- Comprendre le *layout* (conteneurs de mise en page) de NativeScript ;
- Comprendre les *forms* d'Angular, en particulier les **ReactiveForms** ;
- Afficher le courriel et le nom d'utilisateur dans la console.

Projet réalisé : **`B300154023`**

---

## 📁 Structure du travail

```text
4.Forms/300154023/
├── README.md
├── images/
│   ├── 01-formulaire-vide.png
│   ├── 02-formulaire-invalide.png
│   ├── 03-formulaire-envoye.png
│   ├── 04-ns-run-android.png
│   └── 05-console-resultat.png
└── B300154023/
    ├── App_Resources/
    ├── src/app/
    │   ├── app.component.ts / .html
    │   ├── app.routes.ts
    │   └── home/
    │       ├── home.component.html
    │       └── home.component.ts
    ├── nativescript.config.ts
    └── package.json
```

Les dossiers `node_modules/`, `platforms/` et `hooks/` sont générés automatiquement et sont exclus par le `.gitignore` du projet.

---

## 🖼️ Layout containers

NativeScript n'utilise pas de balises HTML (`div`, `p`…). L'interface est construite avec des **conteneurs de mise en page** qui placent leurs éléments enfants :

| Conteneur | Rôle |
|---|---|
| `StackLayout` | Empile les éléments verticalement (ou horizontalement) |
| `GridLayout` | Place les éléments dans une grille de lignes et de colonnes |
| `FlexboxLayout` | Mise en page flexible, comme le Flexbox de CSS |
| `WrapLayout` | Place les éléments à la suite et passe à la ligne au besoin |
| `AbsoluteLayout` | Place les éléments à des coordonnées précises |
| `DockLayout` | Accroche les éléments aux bords (haut, bas, gauche, droite) |

Pour un formulaire, le `StackLayout` est le plus simple : les champs et le bouton s'affichent les uns sous les autres. C'est pourquoi le `GridLayout` du modèle a été remplacé par un `StackLayout`.

---

## 🧮 Forms en Angular

Angular propose deux façons de gérer les formulaires :

| | ReactiveForms | Template Driven Forms |
|---|---|---|
| Module | `ReactiveFormsModule` | `FormsModule` |
| Le modèle est défini dans | le code TypeScript (`FormGroup`, `FormControl`) | le gabarit HTML (`ngModel`) |
| Validation | dans le code (`Validators`) | avec des attributs dans le gabarit |
| Données | synchrones, faciles à tester | asynchrones |
| Utilisation | formulaires complexes | formulaires simples |

Ce laboratoire utilise les **ReactiveForms**.

---

## 🚀 1. Création du projet

Dans mon répertoire `300154023`, avec le patron *blank* Angular :

```powershell
ns create B300154023 --template @nativescript/template-blank-ng
cd B300154023
code .
```

---

## ✍️ 2. ReactiveForms

### home.component.html

Le `<GridLayout>` du modèle est remplacé par un `<StackLayout>` lié au formulaire `signUpForm` :

```xml
<ActionBar>
  <Label text="ReactiveForms"></Label>
</ActionBar>

<StackLayout [formGroup]="signUpForm" class="p-6">
  <Label text="Inscription — INF1083" class="text-2xl font-bold text-center mb-6"></Label>

  <TextField formControlName="email" hint="Email" keyboardType="email" autocapitalizationType="none"
    class="border-b border-gray-400 p-3 mb-4 text-lg"></TextField>
  <TextField formControlName="username" hint="Username" autocapitalizationType="none"
    class="border-b border-gray-400 p-3 mb-6 text-lg"></TextField>

  <Button text="sign up" (tap)="onButtonTap()" class="bg-blue-600 text-white text-lg rounded-lg p-3"></Button>

  <Label [text]="message" textWrap="true" class="text-center text-base mt-6"
    [class.text-green-700]="signUpForm.valid" [class.text-red-600]="!signUpForm.valid"></Label>
</StackLayout>
```

- `[formGroup]` relie le `StackLayout` au `FormGroup` du composant ;
- `formControlName` relie chaque `TextField` à un contrôle du formulaire ;
- `(tap)` est l'*event binding* : il appelle `onButtonTap()` quand on touche le bouton.

### home.component.ts

```typescript
import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  NativeScriptRouterModule,
} from '@nativescript/angular';

@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule,
    NativeScriptFormsModule,
    ReactiveFormsModule,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {
  signUpForm: FormGroup;
  message = '';

  constructor(private formBuilder: FormBuilder) {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
    // Init your component properties here.
    this.signUpForm = this.formBuilder.group({
      email: ['', Validators.required],
      username: ['', Validators.required],
    });
  }

  onButtonTap() {
    console.log(JSON.stringify(this.signUpForm.value));

    if (this.signUpForm.valid) {
      const { email, username } = this.signUpForm.value;
      console.log('Email: ' + email);
      console.log('Username: ' + username);
      this.message = `Inscription envoyée : ${email} / ${username}`;
    } else {
      this.message = 'Veuillez remplir le courriel et le nom d’utilisateur.';
    }
  }
}
```

### ⚠️ Correction importante : les modules à importer

Le « Final Result » de l'énoncé n'importe que `NativeScriptCommonModule` et `NativeScriptRouterModule`. Avec ce code, la liaison `[formGroup]` / `formControlName` ne fonctionne pas, car le composant est *standalone* et ne connaît pas ces directives. J'ai donc ajouté :

- **`ReactiveFormsModule`** (`@angular/forms`) : fournit les directives `formGroup` et `formControlName` ;
- **`NativeScriptFormsModule`** (`@nativescript/angular`) : permet aux `TextField` de NativeScript de transmettre leur valeur au formulaire Angular.

J'ai aussi ajouté :

- l'affichage du courriel et du nom d'utilisateur séparément dans la console, en plus du JSON demandé ;
- un message à l'écran : vert si le formulaire est valide, rouge si un champ obligatoire est vide (`Validators.required`).

---

## ▶️ 3. Exécution sur Android

```powershell
ns run android
```

<img src="images/04-ns-run-android.png" alt="Compilation et installation réussies" width="800">

---

## ✅ 4. Résultat

| Formulaire vide | Champs vides → invalide | Formulaire envoyé |
|:---:|:---:|:---:|
| <img src="images/01-formulaire-vide.png" width="230"> | <img src="images/02-formulaire-invalide.png" width="230"> | <img src="images/03-formulaire-envoye.png" width="230"> |

### 🫵 Courriel et utilisateur affichés dans la console

Les messages `console.log` de l'application s'affichent dans le terminal de `ns run android`, et on peut aussi les lire avec `adb logcat -s JS` :

```text
CONSOLE LOG: {"email":"","username":""}
CONSOLE LOG: {"email":"michel.stive@exemple.com","username":"silaje123"}
CONSOLE LOG: Email: michel.stive@exemple.com
CONSOLE LOG: Username: silaje123
```

<img src="images/05-console-resultat.png" alt="Courriel et utilisateur dans la console" width="800">

La première ligne correspond à un clic sur **sign up** avec les champs vides. Les trois suivantes montrent le courriel et l'utilisateur saisis.

---

## ⚠️ Problème rencontré

Au premier lancement, `ns run android` s'est arrêté avec :

```text
Error in action chain: UNKNOWN: unknown error, open '...\platforms\tempPlugin\core\build.gradle'
```

Le fichier temporaire était verrouillé par l'antivirus pendant la copie. **Solution :** arrêter les processus Gradle, supprimer le dossier `platforms\tempPlugin`, puis relancer `ns run android`. La compilation a ensuite réussi.

---

## 📝 Conclusion

Ce laboratoire m'a permis de comprendre la mise en page avec les conteneurs de NativeScript et la gestion des formulaires avec les ReactiveForms d'Angular : le `FormBuilder` crée le `FormGroup`, les `Validators` contrôlent les champs, et les directives `formGroup` et `formControlName` relient le formulaire à l'interface. J'ai aussi appris qu'un composant *standalone* doit importer lui-même `ReactiveFormsModule` et `NativeScriptFormsModule` pour que le formulaire fonctionne.

---

**INF1083 — Forms | 300154023**
