# 4.Forms — Reactive Forms

**Nom :** Ahmed Islam Belkacemi  
**Numéro étudiant :** 300147065  
**Cours :** INF1083 — Développement d'applications

## Objectif

Ce travail pratique consiste à créer un formulaire réactif avec NativeScript et Angular en utilisant `ReactiveFormsModule`.

Le formulaire permet de saisir :

- une adresse courriel;
- un nom d'utilisateur;
- puis d'afficher les valeurs saisies dans la console lors du clic sur le bouton **SIGN UP**.

## Technologies utilisées

- NativeScript
- Angular
- TypeScript
- Reactive Forms
- Android Emulator

## Fonctionnement

Le formulaire utilise un `FormGroup` contenant deux champs :

- `email`
- `username`

Les deux champs utilisent le validateur `Validators.required`.

Lorsque l'utilisateur appuie sur le bouton **SIGN UP**, la méthode `onButtonTap()` affiche les valeurs du formulaire dans la console.

## Résultat

L'application fonctionne correctement dans l'émulateur Android.

La console affiche les valeurs saisies :

```text
Email: ahmedtest.com
Username: Ahmed
```

## Capture d'écran

![Formulaire Reactive Forms et résultat dans la console](images/02-console-formulaire.png)