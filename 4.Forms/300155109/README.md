# Laboratoire 4 – Angular Forms

**Nom :** Wendyam Kabore  
**Matricule :** 300155109  
**Cours :** INF1083 – Développement d'applications mobiles

## 1. Introduction

Ce laboratoire a pour objectif de découvrir les formulaires réactifs (*Reactive Forms*) avec Angular et NativeScript. Il permet de créer une interface de saisie, de gérer les données entrées par l'utilisateur et de mettre en place des validations.

## 2. Objectifs

- Comprendre l'utilisation des layouts dans NativeScript.
- Découvrir les formulaires réactifs avec Angular.
- Utiliser FormBuilder et FormGroup.
- Associer les champs de saisie aux contrôles du formulaire.
- Appliquer des validations avec Validators.
- Récupérer et afficher les données dans la console.

## 3. Environnement de développement

- **Framework :** Angular 22
- **Technologie mobile :** NativeScript 9
- **Langage :** TypeScript
- **Environnement :** Visual Studio Code
- **Plateforme de test :** Émulateur Android API 37

## 4. Réalisation du formulaire

J'ai créé un formulaire d'inscription contenant deux champs :

- Email
- Username

Le formulaire utilise les éléments NativeScript suivants :

- `ActionBar` pour la barre supérieure.
- `StackLayout` pour organiser verticalement les éléments.
- `TextField` pour permettre la saisie des informations.
- `Button` pour soumettre le formulaire.

**Capture 1 – Formulaire affiché sur l'émulateur Android**

![Formulaire d'inscription](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/main/4.Forms/300155109/images/Screenshot%202026-11-30%20200407.png?raw=true)

## 5. Configuration du formulaire réactif

Dans le fichier `home.component.ts`, j'ai utilisé les éléments suivants :

- `FormBuilder` pour construire le formulaire.
- `FormGroup` pour regrouper les champs.
- `Validators.required` pour rendre les champs obligatoires.
- `ReactiveFormsModule` et `NativeScriptFormsModule` pour gérer les formulaires réactifs et les champs natifs.

Les champs sont associés au formulaire à l'aide de `formControlName`.

## 6. Gestion des données

J'ai créé la méthode `onButtonTap()` pour récupérer les informations saisies.

La méthode vérifie d'abord si le formulaire est valide. Si les champs obligatoires ne sont pas remplis, un message est affiché dans la console.

Lorsque le formulaire est valide, les données sont transformées en JSON avec `JSON.stringify()` et affichées avec `console.log()`.

**Capture 2 – Résultat des données dans PowerShell**

![Résultat JSON](https://github.com/CollegeBoreal/INF1083-200-26A-05/blob/main/4.Forms/300155109/images/Screenshot%202026-11-30%20200747.png?raw=true)

## 7. Test de validation

J'ai effectué un test en laissant les deux champs vides.

Le formulaire détecte les champs invalides et affiche le message suivant :

`Veuillez remplir tous les champs obligatoires.`

Cela permet d'éviter l'envoi des données lorsque les champs obligatoires ne sont pas remplis.


## 8. Conclusion

Ce laboratoire m'a permis de découvrir les formulaires réactifs avec Angular et NativeScript. J'ai appris à créer un formulaire, à associer les champs aux contrôles Angular, à appliquer des validations et à récupérer les données saisies par l'utilisateur.

J'ai également appris à tester une application mobile sur un émulateur Android.
