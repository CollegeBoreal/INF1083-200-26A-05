# 🧮 Laboratoire 4 – Forms Angular

## 👩‍💻 Informations personnelles

- Étudiante : Hana Rekhila
- Matricule : 300155466
- Cours : INF1083-200-26A-05

## 🎯 Objectif

Comprendre les layouts et les formulaires réactifs Angular avec NativeScript.

## 1. Vérification de l'environnement

J'ai vérifié l'installation de NativeScript et la configuration Android dans PowerShell.

```powershell
ns.cmd --version
ns.cmd doctor android
```

NativeScript 9.1.2 est installé et l'environnement Android est correctement configuré.

![Environnement](images/01-environnement.png)

## 2. Création du projet

J'ai créé mon application avec le template Angular demandé.

```powershell
ns.cmd create B300155466 --template @nativescript/template-blank-ng
cd B300155466
code .
```

![Création du projet](images/02-creation-projet.png)

## 3. Création du formulaire

J'ai modifié le fichier `home.component.html` en remplaçant GridLayout par StackLayout.

Le formulaire contient deux champs, Email et Username, ainsi qu'un bouton Sign up.

![Formulaire HTML](images/03-formulaire-html.png)

## 4. Configuration de ReactiveForms

J'ai modifié le fichier `home.component.ts` en utilisant :

- FormBuilder pour créer le formulaire.
- FormGroup pour regrouper les champs.
- Validators.required pour définir les champs obligatoires.
- ReactiveFormsModule pour gérer les formulaires réactifs.
- onButtonTap() pour afficher les données dans la console.

![ReactiveForms](images/04-reactive-forms.png)

## 5. Compilation Android

J'ai exécuté la commande suivante :

```powershell
ns.cmd run android
```

![Compilation](images/05-compilation-android.png)

## 6. Résolution des problèmes

J'ai rencontré un problème de connexion avec l'émulateur Android. J'ai redémarré ADB et l'émulateur.

J'ai également corrigé l'erreur Angular NG0201 en ajoutant ReactiveFormsModule.

La compilation et la synchronisation de l'application ont ensuite réussi.

## 7. Résultat

L'application est compilée et synchronisée sur l'émulateur Android. Le test final de la saisie et de l'affichage des données JSON dans la console reste à confirmer.

## Conclusion

Ce laboratoire m'a permis de comprendre la création d'un formulaire réactif Angular, la disposition des éléments avec StackLayout et la résolution des erreurs de compilation et d'exécution.

## 📚 Références

- [NativeScript](https://docs.nativescript.org/)
- [Angular Forms](https://angular.dev/guide/forms)
- [Laboratoire du professeur](https://github.com/CollegeBoreal/INF1083-200-26A-05/tree/main/4.Forms)
