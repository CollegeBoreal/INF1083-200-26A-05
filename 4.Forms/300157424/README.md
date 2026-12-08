# 🚗 Mon Garage — Inscription (Reactive Forms)

| | |
|---|---|
| **Étudiant** | Madjid Bouamara |
| **Matricule** | 300157424 |
| **Cours** | INF1083 — Développement d'applications |
| **Laboratoire** | 4.Forms |
| **Projet** | [`B300157424`](B300157424) |

---

## 🎯 Objectif

Créer une application mobile **NativeScript + Angular** qui utilise un **formulaire réactif** (*Reactive Forms*). L'utilisateur saisit son courriel et son nom d'utilisateur, et les valeurs sont affichées dans la **console** quand il appuie sur le bouton.

J'ai gardé le thème de mon garage : c'est la page d'inscription de l'application **Mon Garage**. J'ai ajouté un 3ᵉ champ (« Votre voiture ») et une validation.

---

## 🫵 Résultat

![Application et console](images/application-et-console.png)

| Téléphone (émulateur Pixel 8) | Console |
|---|---|
| ![Formulaire](images/formulaire-telephone.png) | ![Console](images/console-resultat.png) |

Les valeurs saisies s'affichent dans la console :

```json
{"email":"madjidbmr28@gmail.com","username":"MADJID","voiture":"Toyota corolla "}
```

---

## 🛠️ 1. Environnement

| Outil | Version |
|---|---|
| Node.js | 26.14.0 |
| NativeScript CLI | 9.1.2 |
| Java JDK | Microsoft OpenJDK 17.0.21 |
| Android Studio | 2026.2.3 (Rabbit 3) |
| Émulateur | Pixel 8 — API 37.2 |

Installation sous Windows :

```powershell
npm install -g nativescript
winget install Microsoft.OpenJDK.17
winget install Google.AndroidStudio
```

Dans Android Studio : **More Actions → Virtual Device Manager → +** pour créer le téléphone virtuel Pixel 8.

> 💡 **Problème rencontré :** `ns doctor android` ne trouvait ni Java (`javac`) ni l'Android SDK. J'ai dû définir les variables d'environnement `JAVA_HOME` et `ANDROID_HOME` :
>
> ```powershell
> [Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Microsoft\jdk-17.0.21.103-hotspot", "User")
> [Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
> ```
>
> Ensuite `ns doctor android` affiche **« No issues were detected »**.

---

## 🚀 2. Création du projet

```powershell
cd INF1083-200-26A-05\4.Forms\300157424
ns create B300157424 --template @nativescript/template-blank-ng
cd B300157424
ns run android
```

La première compilation a pris environ 5 minutes (Gradle télécharge les Build-Tools et les plateformes Android).

---

## 🧩 3. Le formulaire — `home.component.html`

Le `StackLayout` est relié au formulaire avec `[formGroup]`, et chaque `TextField` à un contrôle avec `formControlName` :

```xml
<StackLayout [formGroup]="signUpForm" class="p-4">
  <Label text="Courriel *"></Label>
  <TextField formControlName="email" hint="exemple@courriel.com" keyboardType="email"></TextField>

  <Label text="Nom d'utilisateur *"></Label>
  <TextField formControlName="username" hint="Nom d'utilisateur"></TextField>

  <Label text="Votre voiture"></Label>
  <TextField formControlName="voiture" hint="ex. Toyota Corolla"></TextField>

  <Button text="S'inscrire" (tap)="onButtonTap()"></Button>
  <Label [text]="message" textWrap="true"></Label>
</StackLayout>
```

- `(tap)` est l'évènement de NativeScript pour un toucher (l'équivalent de `(click)` sur le web) ;
- `[text]="message"` affiche un message de confirmation sous le bouton.

---

## ⚙️ 4. Le composant — `home.component.ts`

```typescript
@Component({
  selector: 'Home',
  templateUrl: './home.component.html',
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule,
    NativeScriptFormsModule, // relie les TextField de NativeScript aux formulaires Angular
    ReactiveFormsModule,     // active [formGroup] et formControlName
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeComponent implements OnInit {

  signUpForm!: FormGroup;
  message = '';

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      voiture: [''],
    });
  }

  onButtonTap(): void {
    if (this.signUpForm.invalid) {
      this.message = '⚠️ Courriel valide et utilisateur obligatoires';
      console.log('Formulaire invalide');
      return;
    }
    console.log(JSON.stringify(this.signUpForm.value));
    this.message = '✅ Bienvenue ' + this.signUpForm.value.username + ' !';
  }
}
```

### Les éléments importants

| Élément | Rôle |
|---|---|
| `FormBuilder` | Injecté dans le constructeur, il crée le groupe de champs. |
| `FormGroup` | Regroupe les champs `email`, `username` et `voiture`. |
| `Validators.required` | Le champ ne peut pas être vide. |
| `Validators.email` | Le courriel doit avoir un format valide. |
| `JSON.stringify(...)` | Transforme les valeurs du formulaire en texte pour la console. |

### ⚠️ Pourquoi `NativeScriptFormsModule` et `ReactiveFormsModule` ?

L'exemple des notes de cours n'importe pas ces deux modules. Sans eux, les `TextField` ne sont pas reliés au formulaire : on peut taper du texte, mais le formulaire garde ses valeurs vides et la console affiche `{"email":"","username":""}`. En les ajoutant au tableau `imports` du composant, les valeurs saisies arrivent bien dans `signUpForm.value`.

---

## 🖼️ 5. Layout

La page utilise un **`StackLayout`** : il empile les éléments les uns sous les autres (verticalement). C'est le conteneur le plus simple pour un formulaire. J'ai remplacé le `GridLayout` du modèle de départ par ce `StackLayout`.

---

## ✅ Conclusion

Ce laboratoire m'a montré comment fonctionne un formulaire réactif : le **modèle** du formulaire est défini dans le TypeScript avec `FormBuilder`, puis relié à la vue avec `[formGroup]` et `formControlName`. La plus grosse partie du travail a été la configuration de l'environnement Android sous Windows (JDK, Android Studio, émulateur, variables d'environnement).
