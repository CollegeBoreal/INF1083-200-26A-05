<div align="center">

![Bannière](images/banner.png)

![NativeScript](https://img.shields.io/badge/NativeScript-9.1-3d5afe?style=for-the-badge&logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-dd0031?style=for-the-badge&logo=angular&logoColor=white)
![ReactiveForms](https://img.shields.io/badge/Reactive-Forms-8e24aa?style=for-the-badge)
![Android](https://img.shields.io/badge/Android-API%2037-3ddc84?style=for-the-badge&logo=android&logoColor=white)
![Statut](https://img.shields.io/badge/Labo-Termin%C3%A9-2e7d32?style=for-the-badge)

**Étudiant :** Walid Lahsaien &nbsp;|&nbsp; **ID :** 300156615 &nbsp;|&nbsp; **Cours :** INF1083 – Développement d'applications &nbsp;|&nbsp; **Session :** Automne 2026

</div>

---

## 📑 Table des matières

1. [🎯 Objectif](#-objectif)
2. [🧭 Vue d'ensemble](#-vue-densemble)
3. [🧰 Environnement](#-environnement)
4. [🛠️ Étapes de réalisation](#️-étapes-de-réalisation)
5. [💻 Code final](#-code-final)
6. [📱 Résultats](#-résultats)
7. [⚠️ Difficultés rencontrées](#️-difficultés-rencontrées)
8. [✅ Conclusion](#-conclusion)

---

## 🎯 Objectif

Créer une application **NativeScript + Angular** contenant un **formulaire d'inscription** géré par les **ReactiveForms** : deux champs (`email` et `username`) et un bouton **sign up** qui affiche les valeurs saisies dans la console.

---

## 🧭 Vue d'ensemble

```mermaid
flowchart LR
    A[👤 Utilisateur saisit<br/>email + username] --> B[TextField<br/>formControlName]
    B --> C[FormGroup<br/>signUpForm]
    C --> D[Bouton sign up<br/>tap]
    D --> E[onButtonTap]
    E --> F[🖥️ console.log<br/>JSON.stringify]
```

| Élément | Rôle |
|---|---|
| `FormBuilder` | Construit le formulaire |
| `FormGroup` (`signUpForm`) | Regroupe les contrôles `email` et `username` |
| `Validators.required` | Rend les champs obligatoires |
| `[formGroup]` / `formControlName` | Lient le template au formulaire |
| `(tap)` | Événement du bouton NativeScript |

---

## 🧰 Environnement

| Outil | Détail |
|---|---|
| Système | Windows 11 + PowerShell |
| NativeScript CLI | 9.1.x |
| Gabarit | `@nativescript/template-blank-ng` |
| Java | JDK 21 (Temurin) |
| Émulateur | `Medium_Phone_API_37.0` |
| Dossier du projet | `4.Forms/300156615/B300156615` |

---

## 🛠️ Étapes de réalisation

### 1️⃣ Créer le dossier et le projet

```powershell
cd C:\Users\lahsa\Documents\INF1083-200-26A-05
mkdir 4.Forms\300156615\images
cd 4.Forms\300156615
ns create B300156615 --template @nativescript/template-blank-ng
```

![Création du projet](images/fr1.png)

### 2️⃣ Démarrer l'émulateur Android

```powershell
& "$env:ANDROID_HOME\emulator\emulator.exe" -avd Medium_Phone_API_37.0
```

![Émulateur](images/fr2.png)

### 3️⃣ Compiler et lancer l'application

```powershell
cd B300156615
ns run android
```

![Compilation réussie](images/fr3.png)

### 4️⃣ Modifier le gabarit `home.component.html`

On remplace le `<GridLayout>` par un `<StackLayout>` lié au formulaire.

### 5️⃣ Modifier `home.component.ts`

Injection de `FormBuilder`, création du `FormGroup` dans `ngOnInit()` et ajout de `onButtonTap()`.

---

## 💻 Code final

### `src/app/home/home.component.html`

```html
<ActionBar title="Forms" class="action-bar"></ActionBar>

<StackLayout [formGroup]="signUpForm" class="page">
    <StackLayout class="card">

        <Label text="Créer un compte" class="title"></Label>
        <Label text="Remplis le formulaire pour t'inscrire" class="subtitle"></Label>

        <Label text="COURRIEL" class="field-label"></Label>
        <TextField formControlName="email" hint="exemple@boreal.ca" keyboardType="email"
                   autocorrect="false" autocapitalizationType="none" class="input"></TextField>
        @if (submitted && signUpForm.get('email')?.invalid) {
            <Label text="Le courriel est obligatoire" class="error"></Label>
        }

        <Label text="NOM D'UTILISATEUR" class="field-label"></Label>
        <TextField formControlName="username" hint="ton nom d'utilisateur"
                   autocorrect="false" autocapitalizationType="none" class="input"></TextField>
        @if (submitted && signUpForm.get('username')?.invalid) {
            <Label text="Le nom d'utilisateur est obligatoire" class="error"></Label>
        }

        <Button text="sign up" (tap)="onButtonTap()" class="btn"></Button>

        @if (success) {
            <Label text="Inscription envoyée ✔" class="success"></Label>
        }
    </StackLayout>
</StackLayout>
```

### `src/app/home/home.component.ts`

```ts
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
  signUpForm!: FormGroup;
  submitted = false;
  success = false;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit(): void {
    this.signUpForm = this.formBuilder.group({
      email: ['', Validators.required],
      username: ['', Validators.required],
    });
  }

  onButtonTap() {
    this.submitted = true;
    this.success = false;
    if (this.signUpForm.invalid) {
      return;
    }
    console.log(JSON.stringify(this.signUpForm.value));
    this.success = true;
  }
}
```

### `src/app.css` (ajouté à la fin du fichier)

```css
/* ===== Labo 4 : Forms ===== */
.action-bar { background-color: #0f172a; color: #ffffff; }
.page { background-color: #0f172a; padding: 24; }
.card { background-color: #1e293b; border-radius: 20; padding: 24; margin-top: 24; }
.title { color: #ffffff; font-size: 28; font-weight: bold; text-align: center; }
.subtitle { color: #94a3b8; font-size: 14; text-align: center; margin-bottom: 24; }
.field-label { color: #38bdf8; font-size: 12; font-weight: bold; margin-top: 12; }
.input {
    color: #ffffff; placeholder-color: #64748b; background-color: #0f172a;
    border-radius: 12; border-width: 1; border-color: #334155;
    padding: 12; margin-top: 6; font-size: 16;
}
.error { color: #f87171; font-size: 12; margin-top: 4; }
.btn {
    background-color: #2563eb; color: #ffffff; font-size: 18; font-weight: bold;
    border-radius: 12; height: 52; margin-top: 28; text-transform: none;
}
.success { color: #4ade80; font-size: 14; font-weight: bold; text-align: center; margin-top: 16; }
```

> 💡 Le code demandé par le labo (`FormBuilder`, `FormGroup`, `Validators.required`, `console.log(JSON.stringify(...))`) est conservé. J'ai ajouté une validation visuelle et un style pour améliorer l'interface.

---

## 📱 Résultats

### Version de base (gabarit du labo)

![Formulaire de base](images/fr5.png)

Après avoir tapé un courriel et un nom d'utilisateur puis appuyé sur **sign up**, le terminal affiche la sortie attendue :

![Console de la version de base](images/fr6.png)

### Interface améliorée

Validation des champs obligatoires (messages d'erreur rouges) :

![Validation](images/fr8.png)

Formulaire rempli, message de succès et sortie de la console :

![Interface finale](images/fr7.png)

```json
{"email":"300156615@boreal.ca","username":"walid"}
```

| Champ | Valeur saisie |
|---|---|
| `email` | `300156615@boreal.ca` |
| `username` | `walid` |

✅ Le résultat attendu est obtenu : les deux valeurs sont affichées dans la console.

---

## ⚠️ Difficultés rencontrées

| # | Problème | Cause | Solution |
|---|---|---|---|
| 1 | `adb: no devices/emulators found` puis `- waiting for device -` | L'émulateur n'était plus démarré | Relancer l'émulateur avec `emulator.exe -avd Medium_Phone_API_37.0` |
| 2 | L'ancienne application (liste « Computer Scientists ») s'affichait | Les projets 2.NativeScript et 4.Forms ont le **même identifiant** `org.nativescript.B300156615` : le dernier installé remplace l'autre | Relancer `ns run android` depuis le dossier `4.Forms` |
| 3 | `NG01203: No value accessor for form control name: 'email'` | Le `TextField` natif n'a pas d'accesseur de valeur pour Angular | Ajouter `NativeScriptFormsModule` dans les `imports` du composant (en plus de `ReactiveFormsModule`) |

---

## ✅ Conclusion

Ce labo montre comment lier un formulaire **Angular ReactiveForms** à des champs **NativeScript**. Points retenus :

- `ReactiveFormsModule` fournit `[formGroup]` et `formControlName`.
- `NativeScriptFormsModule` est **indispensable** pour que les `TextField` natifs fonctionnent avec les formulaires Angular.
- `FormBuilder` simplifie la création du groupe de contrôles et `Validators.required` rend les champs obligatoires.
- `JSON.stringify(this.signUpForm.value)` permet d'afficher facilement les valeurs saisies.
- Le CSS NativeScript (classes dans `app.css`) permet d'obtenir une interface soignée sans changer la logique du formulaire.
