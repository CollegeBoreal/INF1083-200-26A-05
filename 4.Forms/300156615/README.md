<div align="center">

<img src="images/banner.png" alt="Bannière Labo 4 Forms" width="100%">

<br>

![NativeScript](https://img.shields.io/badge/NativeScript-9.1-3d5afe?style=for-the-badge&logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-dd0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-API%2037-3ddc84?style=for-the-badge&logo=android&logoColor=white)
![Forms](https://img.shields.io/badge/Reactive-Forms-8e24aa?style=for-the-badge)
![Statut](https://img.shields.io/badge/Statut-Termin%C3%A9%20%E2%9C%94-2e7d32?style=for-the-badge)

### 📝 Labo 4 : Formulaires réactifs avec NativeScript et Angular

| 👤 Étudiant | 🆔 ID | 📚 Cours | 🏫 Établissement | 🗓️ Session |
|:---:|:---:|:---:|:---:|:---:|
| **Walid Lahsaien** | **300156615** | INF1083 – Développement d'applications | Collège Boréal | Automne 2026 |

</div>

---

## 📑 Table des matières

| | Section |
|:---:|---|
| 🎯 | [Objectif](#-objectif) |
| 🧭 | [Vue d'ensemble](#-vue-densemble) |
| 🧰 | [Environnement](#-environnement) |
| 🗂️ | [Structure du projet](#️-structure-du-projet) |
| 🛠️ | [Étapes de réalisation](#️-étapes-de-réalisation) |
| 💻 | [Code final](#-code-final) |
| 📱 | [Résultats](#-résultats) |
| ⚠️ | [Difficultés rencontrées](#️-difficultés-rencontrées) |
| 🧠 | [Concepts à retenir](#-concepts-à-retenir) |
| ✅ | [Conclusion](#-conclusion) |

---

## 🎯 Objectif

> Créer une application **NativeScript + Angular** avec un **formulaire d'inscription** géré par les **ReactiveForms**.

| ✔ | Élément demandé |
|:---:|---|
| ✅ | Deux champs : **email** et **username** |
| ✅ | Un bouton **sign up** déclenchant `onButtonTap()` |
| ✅ | Champs obligatoires avec `Validators.required` |
| ✅ | Affichage des valeurs saisies dans la **console** avec `JSON.stringify` |
| ✨ | *Bonus :* messages d'erreur, message de succès et interface stylée |

---

## 🧭 Vue d'ensemble

### Flux de données

```mermaid
flowchart LR
    A["👤 Utilisateur<br/>saisit email + username"] --> B["📝 TextField<br/>formControlName"]
    B --> C["📦 FormGroup<br/>signUpForm"]
    C --> D{"✅ Formulaire<br/>valide ?"}
    D -- Non --> E["🔴 Messages<br/>d'erreur"]
    D -- Oui --> F["🖥️ console.log<br/>JSON.stringify"]
    F --> G["🟢 Inscription<br/>envoyée ✔"]
```

### Séquence d'un appui sur « sign up »

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant B as Bouton sign up
    participant C as HomeComponent
    participant F as signUpForm
    U->>B: tap
    B->>C: onButtonTap()
    C->>C: submitted = true
    C->>F: invalid ?
    alt champs vides
        F-->>C: oui
        C-->>U: messages d'erreur rouges
    else champs remplis
        F-->>C: non
        C->>C: console.log(JSON.stringify(value))
        C-->>U: Inscription envoyée ✔
    end
```

### Rôle de chaque élément

| Élément | Rôle |
|---|---|
| `FormBuilder` | Construit le formulaire de façon concise |
| `FormGroup` (`signUpForm`) | Regroupe les contrôles `email` et `username` |
| `Validators.required` | Rend un champ obligatoire |
| `[formGroup]` | Lie le template au `FormGroup` |
| `formControlName` | Lie un `TextField` à un contrôle |
| `(tap)` | Événement de clic du bouton NativeScript |
| `ReactiveFormsModule` | Fournit les directives Angular des formulaires |
| `NativeScriptFormsModule` | Permet aux `TextField` natifs de fonctionner avec Angular |

---

## 🧰 Environnement

| 🔧 Outil | 📌 Détail |
|---|---|
| Système | Windows 11 + PowerShell |
| NativeScript CLI | 9.1.x |
| Gabarit | `@nativescript/template-blank-ng` |
| Angular | 22 (composants standalone) |
| Java | JDK 21 (Temurin) |
| Émulateur | `Medium_Phone_API_37.0` (Android) |
| Identifiant de l'app | `org.nativescript.B300156615` |

---

## 🗂️ Structure du projet

```text
4.Forms/
└── 300156615/
    ├── README.md
    ├── images/                  ← captures d'écran
    └── B300156615/
        ├── nativescript.config.ts
        ├── package.json
        └── src/
            ├── app.css          ← styles de l'interface (ajoutés)
            └── app/
                ├── app.routes.ts
                └── home/
                    ├── home.component.html   ← formulaire
                    └── home.component.ts     ← logique ReactiveForms
```

---

## 🛠️ Étapes de réalisation

### 1️⃣ Créer le dossier et le projet

```powershell
cd C:\Users\lahsa\Documents\INF1083-200-26A-05
mkdir 4.Forms\300156615\images
cd 4.Forms\300156615
ns create B300156615 --template @nativescript/template-blank-ng
```

<div align="center">
<img src="images/fr1.png" alt="Création du projet" width="80%">
<br><sub>📸 Création du projet avec <code>ns create</code></sub>
</div>

### 2️⃣ Démarrer l'émulateur Android

```powershell
& "$env:ANDROID_HOME\emulator\emulator.exe" -avd Medium_Phone_API_37.0
```

<div align="center">
<img src="images/fr2.png" alt="Émulateur" width="80%">
<br><sub>📸 Démarrage de l'émulateur</sub>
</div>

### 3️⃣ Compiler et lancer l'application

```powershell
cd B300156615
ns run android
```

<div align="center">
<img src="images/fr3.png" alt="Compilation réussie" width="80%">
<br><sub>📸 Compilation réussie et application installée</sub>
</div>

### 4️⃣ Modifier le gabarit `home.component.html`

Le `<GridLayout>` par défaut est remplacé par un `<StackLayout [formGroup]="signUpForm">` contenant deux `TextField` et un `Button`.

### 5️⃣ Modifier `home.component.ts`

- injecter `FormBuilder` dans le constructeur ;
- déclarer `signUpForm: FormGroup` ;
- créer le groupe dans `ngOnInit()` avec `Validators.required` ;
- écrire `onButtonTap()` qui affiche les valeurs avec `console.log`.

### 6️⃣ Améliorer l'interface

Ajout de classes CSS dans `src/app.css` : carte centrée, fond sombre, champs arrondis, bouton bleu, messages d'erreur et de succès.

---

## 💻 Code final

<details open>
<summary><b>📄 home.component.html</b></summary>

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
</details>

<details open>
<summary><b>📄 home.component.ts</b></summary>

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
</details>

<details>
<summary><b>🎨 src/app.css (ajouté à la fin du fichier)</b></summary>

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
</details>

> [!NOTE]
> Le code exigé par le labo (`FormBuilder`, `FormGroup`, `Validators.required`, `console.log(JSON.stringify(...))`) est conservé. La validation visuelle et le style sont des ajouts.

---

## 📱 Résultats

### 🔹 Version de base (gabarit du labo)

<table>
<tr>
<td align="center" width="50%"><img src="images/fr5.png" alt="Formulaire de base"><br><sub>1️⃣ Formulaire de base dans l'émulateur</sub></td>
<td align="center" width="50%"><img src="images/fr6.png" alt="Console de la version de base"><br><sub>2️⃣ Valeurs affichées dans la console</sub></td>
</tr>
</table>

### 🔹 Interface améliorée

<table>
<tr>
<td align="center" width="50%"><img src="images/fr8.png" alt="Validation"><br><sub>🔴 Validation : champs obligatoires</sub></td>
<td align="center" width="50%"><img src="images/fr7.png" alt="Interface finale"><br><sub>🟢 Formulaire rempli + sortie de la console</sub></td>
</tr>
</table>

### 🖥️ Sortie de la console

```json
{"email":"300156615@boreal.ca","username":"walid"}
```

| Champ | Valeur saisie |
|:---:|:---:|
| `email` | `300156615@boreal.ca` |
| `username` | `walid` |

> [!TIP]
> ✅ **Résultat attendu obtenu :** l'email et le nom d'utilisateur saisis sont affichés dans la console.

---

## ⚠️ Difficultés rencontrées

| # | 🐞 Problème | 🔍 Cause | 🛠️ Solution |
|:---:|---|---|---|
| 1 | `adb: no devices/emulators found`, puis `- waiting for device -` | L'émulateur n'était plus démarré | Relancer l'émulateur avec `emulator.exe -avd Medium_Phone_API_37.0` |
| 2 | Une ancienne application (liste « Computer Scientists ») s'affichait | Les projets 2.NativeScript et 4.Forms ont le **même identifiant** `org.nativescript.B300156615` : le dernier installé remplace l'autre | Relancer `ns run android` depuis le dossier `4.Forms` |
| 3 | `NG01203: No value accessor for form control name: 'email'` | Le `TextField` natif n'a pas d'accesseur de valeur pour Angular | Ajouter `NativeScriptFormsModule` dans les `imports` du composant |

> [!WARNING]
> **Piège principal :** `ReactiveFormsModule` ne suffit pas avec NativeScript. Sans `NativeScriptFormsModule`, les `TextField` ne sont pas reconnus par les formulaires Angular.

---

## 🧠 Concepts à retenir

<table>
<tr>
<td width="50%" valign="top">

### 🧩 Template-driven vs Reactive

| | Reactive |
|---|---|
| Définition | Dans la classe TypeScript |
| Lien | `[formGroup]`, `formControlName` |
| Atout | Validation et test simples |

</td>
<td width="50%" valign="top">

### 📐 Layouts NativeScript

| Conteneur | Usage |
|---|---|
| `StackLayout` | Empile les enfants |
| `GridLayout` | Grille lignes / colonnes |
| `FlexboxLayout` | Disposition flexible |

</td>
</tr>
</table>

---

## ✅ Conclusion

Ce labo montre comment relier un formulaire **Angular ReactiveForms** à des champs **NativeScript** :

- 🧱 `FormBuilder` simplifie la création du `FormGroup` ;
- 🔗 `NativeScriptFormsModule` est **indispensable** pour les `TextField` natifs ;
- ✔️ `Validators.required` rend les champs obligatoires ;
- 🖥️ `JSON.stringify(this.signUpForm.value)` affiche les valeurs saisies ;
- 🎨 le CSS NativeScript permet une interface soignée sans changer la logique du formulaire.

<div align="center">

**🎉 Labo 4 terminé — Walid Lahsaien · 300156615**

</div>
