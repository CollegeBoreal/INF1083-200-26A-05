# 📝 Forms — INF1083

👤 **Younes Lounis** · 🆔 **300157416** · :octocat: [@lounisyounes](https://github.com/lounisyounes)
Collège Boréal · INF1083 — Développement d'applications · Automne 2026

---

## 🎯 Objectif

Créer une application **NativeScript + Angular** avec un formulaire **ReactiveForms** (courriel et nom d'utilisateur), puis **afficher les champs dans la console** quand on appuie sur le bouton *sign up*.

Projet réalisé : **`B300157416`**

```text
4.Forms/300157416/
├── README.md
├── images/
│   ├── 01-formulaire.png
│   ├── 02-validation.png
│   ├── 03-formulaire-rempli.png
│   ├── 04-resultat.png
│   └── 05-console.png
└── B300157416/                      ← projet NativeScript (template blank-ng)
    └── src/app/home/
        ├── home.component.html          ← formulaire (StackLayout + formGroup)
        └── home.component.ts            ← FormBuilder, Validators, onButtonTap()
```

---

## ▶️ Exécuter le projet

```powershell
cd 4.Forms\300157416\B300157416
npm install
ns run android
```

---

## 🚀 1. Création du projet

```powershell
ns create B300157416 --template @nativescript/template-blank-ng
cd B300157416
code .
```

---

## 🖼️ 2. Layout

Le formulaire utilise un **`StackLayout`** : les éléments sont empilés verticalement (titre, libellés, champs, bouton, résultat).

---

## :abacus: 3. ReactiveForms

### `home.component.html`

Le `<GridLayout>` du modèle a été remplacé par le formulaire :

```xml
<StackLayout [formGroup]="signUpForm" class="p-6">
  <Label text="Courriel"></Label>
  <TextField formControlName="email" hint="Email" keyboardType="email"></TextField>
  <Label *ngIf="champInvalide('email')" text="Courriel invalide"></Label>

  <Label text="Nom d'utilisateur"></Label>
  <TextField formControlName="username" hint="Username"></TextField>
  <Label *ngIf="champInvalide('username')" text="Nom d'utilisateur obligatoire"></Label>

  <Button text="sign up" (tap)="onButtonTap()" [isEnabled]="signUpForm.valid"></Button>

  <Label *ngIf="resultat" [text]="resultat" textWrap="true"></Label>
</StackLayout>
```

### `home.component.ts`

```typescript
@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [NativeScriptCommonModule, NativeScriptRouterModule, NativeScriptFormsModule, ReactiveFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {

  signUpForm: FormGroup;
  resultat = '';

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
    });
  }

  onButtonTap() {
    const { email, username } = this.signUpForm.value;

    // Afficher les champs sur la console
    console.log(JSON.stringify(this.signUpForm.value));
    console.log(`Courriel : ${email}`);
    console.log(`Utilisateur : ${username}`);

    this.resultat = `Inscription envoyée ✔\nCourriel : ${email}\nUtilisateur : ${username}`;
  }
}
```

> 💡 Pour utiliser `[formGroup]` et `formControlName` avec les `TextField` de NativeScript, il faut importer **`ReactiveFormsModule`** et **`NativeScriptFormsModule`** dans le composant.

### ➕ Ajouts par rapport à l'exemple

| Ajout | Rôle |
|---|---|
| `Validators.email` | Vérifie que le courriel est valide |
| Messages d'erreur | *Courriel invalide* / *Nom d'utilisateur obligatoire* |
| `[isEnabled]="signUpForm.valid"` | Le bouton reste désactivé tant que le formulaire est invalide |
| Résultat à l'écran | Le courriel et l'utilisateur s'affichent aussi dans l'application |

---

## ▶️ 4. Exécution

```powershell
ns run android
```

> 💡 Sur Windows, Gradle demande le **JDK 17** (`JAVA_HOME`).

---

## 🫵 5. Résultat

| Formulaire vide | Validation | Formulaire rempli | Après *sign up* |
|:---:|:---:|:---:|:---:|
| <img src="images/01-formulaire.png" width="200" alt="Formulaire vide"> | <img src="images/02-validation.png" width="200" alt="Courriel invalide"> | <img src="images/03-formulaire-rempli.png" width="200" alt="Formulaire rempli"> | <img src="images/04-resultat.png" width="200" alt="Résultat"> |

### 🖥️ Console

Les champs du formulaire s'affichent dans la console :

<img src="images/05-console.png" width="800" alt="Console : courriel et utilisateur">

```text
JS: CONSOLE LOG: {"email":"youneslounis@monboreal.ca","username":"lounisyounes"}
JS: CONSOLE LOG: Courriel : youneslounis@monboreal.ca
JS: CONSOLE LOG: Utilisateur : lounisyounes
```

---

## 📚 Références

- [NativeScript — Layout containers](https://docs.nativescript.org/ui/#layout-containers)
- [Angular — Reactive Forms](https://angular.dev/guide/forms/reactive-forms)
