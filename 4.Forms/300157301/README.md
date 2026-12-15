# Laboratoire 4 – Forms avec Angular et NativeScript

**Cours :** INF1083 – Utilisation des outils de développement  
**Numéro d’étudiant :** 300157301  
**Nom du projet :** B300157301

## 1. Présentation du laboratoire

Ce laboratoire consiste à créer un formulaire d'inscription avec Angular et NativeScript. Le formulaire permet à l'utilisateur de saisir son adresse courriel et son nom d'utilisateur.

L'objectif est de mettre en pratique les formulaires réactifs d'Angular et de comprendre comment récupérer les informations saisies par l'utilisateur dans une application mobile.

## 2. Objectifs

Les principaux objectifs de ce laboratoire sont :

- Créer un formulaire avec Angular et NativeScript.
- Utiliser `FormBuilder` et `FormGroup` pour gérer les champs.
- Ajouter des validateurs avec `Validators`.
- Associer les champs du formulaire à leurs contrôles avec `formControlName`.
- Récupérer et afficher les informations saisies dans la console.

## 3. Réalisation du formulaire

Le formulaire contient deux champs :

- **Email :** permet à l'utilisateur de saisir son adresse courriel.
- **Username :** permet à l'utilisateur de saisir son nom d'utilisateur.

Un bouton **Sign up** permet de déclencher la méthode `onButtonTap()`.

## 4. Gestion du formulaire avec Angular

Le formulaire est créé à l'aide de `FormBuilder` et de `FormGroup`.

Les validateurs `Validators.required` sont utilisés pour rendre obligatoires les champs Email et Username.

La propriété `formControlName` permet de relier chaque champ de saisie à son contrôle dans le formulaire.

Lorsque l'utilisateur appuie sur le bouton, la méthode `onButtonTap()` récupère les valeurs du formulaire et les affiche dans la console au format JSON.

## 5. Technologies utilisées

- Angular
- NativeScript
- TypeScript
- Reactive Forms
- Android Emulator
- Visual Studio Code

## 6. Compilation du projet

La compilation de l'application Android a été effectuée avec la commande suivante :

```powershell
ns.cmd build android
```

La compilation s'est terminée avec succès. Le message affiché était :

```text
webpack compiled successfully
Project successfully prepared (android)
Project successfully built.
```

Le fichier APK généré se trouve dans le dossier :

`B300157301/platforms/android/app/build/outputs/apk/debug/app-debug.apk`

## 7. Captures d'écran et images

Le dossier `images` contient quatre captures d'écran et deux images qui illustrent le travail réalisé pendant le laboratoire.

Les fichiers présents sont :

**Captures d'écran :**
- `im.png`
- `imag.png`
- `image.png`
- `img.png`

**Images :**
- `img1.jpeg`
- `img2.jpeg`

## 8. Structure du projet

```text
4.Forms/
└── 300157301/
    ├── B300157301/
    │   ├── src/
    │   │   └── app/
    │   │       └── home/
    │   │           ├── home.component.ts
    │   │           └── home.component.html
    │   ├── platforms/
    │   └── package.json
    ├── images/
    │   ├── im.png
    │   ├── imag.png
    │   ├── image.png
    │   ├── img.png
    │   ├── img1.jpeg
    │   └── img2.jpeg
    └── README.md
```

## 9. Conclusion

Ce laboratoire m'a permis de pratiquer la création et la gestion d'un formulaire réactif avec Angular et NativeScript. J'ai appris à utiliser les contrôles de formulaire, à ajouter des validations et à récupérer les données saisies par l'utilisateur. La compilation du projet Android s'est également terminée avec succès.
<img width="1526" height="430" alt="im" src="https://github.com/user-attachments/assets/923aac9e-7985-47d0-a499-ca6689f55e54" />
<img width="1920" height="1020" alt="imag" src="https://github.com/user-attachments/assets/c22940f2-baaa-47f1-a85d-1791d415873f" />
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/5d8fe4f4-4eb3-42fd-a338-6c6716eebfad" />
<img width="1920" height="1020" alt="img" src="https://github.com/user-attachments/assets/700daeeb-828f-4490-936d-d011b997319f" />


