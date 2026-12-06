# 🧮 Laboratoire Forms : formulaire réactif Angular avec NativeScript

**Étudiant :** Nabil Hafsi  
**Numéro étudiant :** 300151732  
**Cours :** INF1083-200-26A-05  
**Date :** 5 décembre 2026

---

# Introduction

Ce laboratoire consiste à créer une application mobile NativeScript avec Angular, puis à y ajouter un formulaire réactif (*Reactive Forms*) composé de deux champs, le courriel et le nom d'utilisateur, et d'un bouton. Au clic sur le bouton, les valeurs saisies sont affichées dans la console.

---

# Objectifs

- Créer un projet NativeScript Angular;
- Comprendre le *layout* `StackLayout`;
- Utiliser les formulaires réactifs d'Angular (`FormBuilder`, `FormGroup`, `Validators`);
- Afficher dans la console les valeurs saisies dans le formulaire.

---

## 1. Création du projet

Le projet a été créé dans le dossier `4.Forms/300151732` avec la commande :

```powershell
ns create B300151732 --template @nativescript/template-blank-ng
```

### Figure 1 – Création réussie du projet

<p align="center">
  <a href="images/01-ns-create.png">
    <img src="images/01-ns-create.png" width="600">
  </a>
</p>

*Le projet B300151732 a été créé avec succès.*

---

## 2. Structure du projet

Le composant à modifier se trouve dans `src/app/home`, avec un fichier HTML pour la page et un fichier TypeScript pour sa logique.

### Figure 2 – Structure du projet dans Visual Studio Code

<p align="center">
  <a href="images/02-structure.png">
    <img src="images/02-structure.png" width="800">
  </a>
</p>

*Les fichiers `home.component.html` et `home.component.ts` sont les deux fichiers modifiés.*

---

## 3. Modification du gabarit HTML

Le `GridLayout` d'origine a été remplacé par un `StackLayout` lié au groupe de formulaire `signUpForm`. Il contient deux champs de saisie et un bouton qui appelle la méthode `onButtonTap()`.

```html
<ActionBar>
  <Label text="Home"></Label>
</ActionBar>

<StackLayout [formGroup]="signUpForm">
  <TextField formControlName="email" hint="Email" keyboardType="email"></TextField>
  <TextField formControlName="username" hint="Username"></TextField>
  <Button text="sign up" (tap)="onButtonTap()"></Button>
</StackLayout>
```

### Figure 3 – Fichier `home.component.html`

<p align="center">
  <a href="images/03-home-html.png">
    <img src="images/03-home-html.png" width="800">
  </a>
</p>

*Le formulaire est défini avec `[formGroup]` et `formControlName`.*

---

## 4. Modification du composant TypeScript

Le composant injecte `FormBuilder`, crée le groupe `signUpForm` avec deux champs obligatoires dans `ngOnInit()`, et affiche les valeurs en JSON dans la console dans `onButtonTap()`.

### Figure 4 – Fichier `home.component.ts`

<p align="center">
  <a href="images/04-home-ts.png">
    <img src="images/04-home-ts.png" width="800">
  </a>
</p>

*Le composant importe `ReactiveFormsModule` et `NativeScriptFormsModule`.*

---

## 5. Problème rencontré : *No value accessor*

Au premier lancement, avec seulement `ReactiveFormsModule`, l'application a affiché l'erreur suivante :

```text
ERROR Error: NG01203: No value accessor for form control name: 'email'.
```

Angular ne savait pas relier un champ `TextField` natif à un `formControlName`. La solution a été d'ajouter `NativeScriptFormsModule`, qui fournit cet adaptateur, aux imports du composant :

```typescript
imports: [
  NativeScriptCommonModule,
  NativeScriptRouterModule,
  NativeScriptFormsModule,
  ReactiveFormsModule,
],
```

---

## 6. Exécution de l'application

L'application a été lancée sur l'émulateur Android (Medium Phone API 37.0) avec :

```powershell
ns run android
```

### Figure 5 – Formulaire dans l'émulateur

<p align="center">
  <a href="images/05-formulaire.png">
    <img src="images/05-formulaire.png" width="500">
  </a>
</p>

*Le formulaire rempli avec des valeurs d'exemple : `test@exemple.com` et `etudiant1`.*

---

## 7. Résultat dans la console

Après un clic sur le bouton **sign up**, les valeurs saisies s'affichent dans le terminal :

```json
{"email":"test@exemple.com","username":"etudiant1"}
```

### Figure 6 – Valeurs affichées dans la console

<p align="center">
  <a href="images/06-console.png">
    <img src="images/06-console.png" width="700">
  </a>
</p>

*La console affiche le courriel et le nom d'utilisateur, ce qui répond à l'objectif de l'exercice.*

---

# Structure du répertoire

```text
300151732/
├── README.md
├── images/
│   ├── .gitkeep
│   ├── 01-ns-create.png
│   ├── 02-structure.png
│   ├── 03-home-html.png
│   ├── 04-home-ts.png
│   ├── 05-formulaire.png
│   └── 06-console.png
└── B300151732/
```

---

# Conclusion

Ce laboratoire a permis de créer un formulaire réactif dans une application NativeScript Angular. La correction de l'erreur *No value accessor* a montré que les champs natifs ont besoin de `NativeScriptFormsModule` en plus de `ReactiveFormsModule`. Le formulaire fonctionne et les valeurs saisies s'affichent bien dans la console.

---

# Références

- NativeScript : https://nativescript.org/
- Layouts NativeScript : https://docs.nativescript.org/ui/#layout-containers
- Formulaires Angular : https://angular.io/guide/forms
