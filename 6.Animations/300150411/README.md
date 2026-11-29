# 6. Animations — NativeScript

**Étudiant :** Bourhane Kessouri  
**Numéro étudiant :** 300150411  
**Cours :** INF1083 — Développement d'applications  
**Projet :** B300150411

## 🎯 Objectif

L'objectif de ce laboratoire est de découvrir et de mettre en pratique deux méthodes d'animation avec NativeScript et Angular :

- Animation déclarative avec CSS / SCSS et `@keyframes`.
- Animation impérative avec TypeScript et la méthode `animate()`.

Le projet utilise le modèle NativeScript avec une navigation par tiroir (Drawer Navigation).

La commande utilisée pour créer le projet est :

```powershell
ns create b300150411 --template @nativescript/template-drawer-navigation-ng
```

Le projet a été créé dans le dossier :

`C:\Users\owner\Desktop\Projet-Animations\b300150411`

## 🎨 1. Animation déclarative

La première animation est prévue dans la page Home.

Elle utilise une animation CSS définie avec `@keyframes`.

Le but est de modifier progressivement la couleur d'arrière-plan d'un bouton, en passant du rouge au vert.

### Code SCSS

Fichier : `home.component.scss`

```scss
@keyframes bgAnimation {
    from {
        background-color: red;
    }

    to {
        background-color: green;
    }
}

.background {
    animation-name: bgAnimation;
    animation-duration: 2s;
    animation-fill-mode: forwards;
}
```

### Code HTML

Fichier : `home.component.html`

```html
<Button text="{N}" class="background"></Button>
```

Le fichier `home.component.ts` doit également déclarer la feuille de style :

```typescript
styleUrls: ["./home.component.scss"]
```

### ⚙️ Fonctionnement

Au lancement de la page :

- Le bouton commence avec une couleur rouge.
- Sa couleur change progressivement vers le vert.
- L'animation dure deux secondes.
- La propriété `animation-fill-mode: forwards` permet de conserver l'état final de l'animation.

Cette méthode permet de créer une animation automatiquement à l'aide de CSS / SCSS.

📸 **Capture à ajouter :** résultat de l'animation déclarative dans la page Home.

## 🚀 2. Animation impérative

La deuxième animation est prévue dans la page Browse.

Contrairement à l'animation déclarative, cette animation est contrôlée directement avec TypeScript.

Une image NativeScript est placée dans un `AbsoluteLayout`. Un bouton permet de déclencher l'animation.

### Code HTML

Fichier : `browse.component.html`

```html
<StackLayout>
    <AbsoluteLayout
        width="300"
        height="300"
        class="bg-primary m-15"
        borderRadius="20">

        <Image
            #cible
            src="res://icon"
            class="img-rounded">
        </Image>

    </AbsoluteLayout>

    <Button
        text="Animate"
        (tap)="animate(cible)"
        class="btn btn-primary btn-active">
    </Button>
</StackLayout>
```

### Code TypeScript

Fichier : `browse.component.ts`

La méthode `animate()` utilise la méthode NativeScript `animate()` pour effectuer plusieurs transformations successives.

```typescript
import { View } from "@nativescript/core";

animate(view: View) {
    let duration = 300;

    view.animate({ opacity: 0, duration: duration })
        .then(() => view.animate({
            opacity: 1,
            duration: duration
        }))
        .then(() => view.animate({
            translate: { x: 200, y: 200 },
            duration: duration
        }))
        .then(() => view.animate({
            translate: { x: 0, y: 0 },
            duration: duration
        }))
        .then(() => view.animate({
            scale: { x: 5, y: 5 },
            duration: duration
        }))
        .then(() => view.animate({
            scale: { x: 1, y: 1 },
            duration: duration
        }))
        .then(() => view.animate({
            rotate: 180,
            duration: duration
        }))
        .then(() => view.animate({
            rotate: 0,
            duration: duration
        }))
        .then(() => {
            console.log("Animation finished");
        })
        .catch((e) => {
            console.log(e.message);
        });
}
```

### ⚡ Séquence d'animation

Lorsque l'utilisateur appuie sur le bouton Animate, les étapes suivantes sont exécutées :

1. Diminution de l'opacité de l'image.
2. Retour de l'opacité à sa valeur normale.
3. Déplacement de l'image.
4. Retour à sa position initiale.
5. Agrandissement de l'image.
6. Retour à sa taille normale.
7. Rotation de 180 degrés.
8. Retour à la rotation initiale.

Chaque animation utilise une durée de 300 millisecondes.

Les différentes étapes sont enchaînées avec des Promises grâce à `.then()`. La méthode `.catch()` permet de gérer les erreurs.

📸 **Capture à ajouter :** interface de l'animation impérative dans la page Browse.

## 🖥️ 3. Préparation et configuration Android

Pour exécuter le projet sur Android, j'ai préparé l'environnement de développement.

Les outils utilisés sont :

- Visual Studio Code.
- Node.js et npm.
- NativeScript CLI.
- Android Studio.
- Android SDK.
- Java JDK 17.

J'ai vérifié le chemin du SDK Android avec PowerShell :

```powershell
$env:ANDROID_HOME
```

Le résultat obtenu est :

```text
C:\Users\owner\AppData\Local\Android\Sdk
```

J'ai également vérifié la présence de l'appareil virtuel :

```powershell
& "$env:ANDROID_HOME\emulator\emulator.exe" -list-avds
```

Résultat :

```text
Pixel_6_API_36
```

## ⚠️ 4. Difficulté rencontrée avec l'émulateur

Pendant le démarrage de l'émulateur, j'ai rencontré un problème lié à l'accélération matérielle.

Le message affiché dans PowerShell était :

```text
x86_64 emulation currently requires hardware acceleration!

Android Emulator hypervisor driver is not installed on this machine
```

J'ai essayé d'installer le pilote Android Emulator Hypervisor Driver depuis Android Studio.

Le téléchargement a été effectué, mais Android Studio a affiché une erreur pendant la finalisation de l'installation.

Cette difficulté a empêché le démarrage de l'appareil virtuel et la vérification finale de l'application sur Android.

## 📁 5. Organisation du projet

Le projet NativeScript est situé dans le dossier `Projet-Animations`.

La structure attendue pour les fichiers des animations est la suivante :

```text
Projet-Animations/
│
└── b300150411/
    │
    ├── README.md
    │
    └── src/
        └── app/
            │
            ├── home/
            │   ├── home.component.html
            │   ├── home.component.scss
            │   ├── home.component.ts
            │   └── home.module.ts
            │
            └── browse/
                ├── browse.component.html
                ├── browse.component.ts
                └── browse.module.ts
```

Les noms et l'emplacement exacts des fichiers doivent être vérifiés dans le projet généré.

## 📚 6. Concepts utilisés

Ce laboratoire aborde les concepts suivants :

- NativeScript.
- Angular.
- TypeScript.
- HTML NativeScript.
- CSS / SCSS.
- `@keyframes`.
- `animation-name`.
- `animation-duration`.
- `animation-fill-mode`.
- `animate()`.
- Promises.
- `AbsoluteLayout`.
- Opacity.
- Translation.
- Scale.
- Rotation.
- Gestion des événements avec `(tap)`.
- Console de débogage.

## ⚖️ 7. Comparaison des deux méthodes

| Animation déclarative | Animation impérative |
|---|---|
| Utilise CSS / SCSS | Utilise TypeScript |
| Utilise `@keyframes` | Utilise `animate()` |
| Se lance automatiquement | Se déclenche avec un bouton |
| Simple à configurer | Permet un contrôle précis |
| Adaptée aux effets simples | Adaptée aux séquences complexes |
| Utilise les propriétés CSS | Utilise des Promises |

## 📝 Conclusion

Ce laboratoire m'a permis de découvrir les possibilités d'animation offertes par NativeScript et Angular.

J'ai étudié deux approches différentes : l'animation déclarative avec CSS / SCSS et l'animation impérative avec TypeScript.

La première méthode permet de créer des effets visuels simples, tandis que la deuxième permet de contrôler plusieurs transformations successives comme l'opacité, le déplacement, l'agrandissement et la rotation.

J'ai également appris à préparer un environnement de développement Android et à utiliser PowerShell pour vérifier la configuration du SDK et de l'émulateur.

Une difficulté liée au pilote d'accélération Android reste à résoudre avant de pouvoir effectuer la démonstration finale sur l'appareil virtuel.

<image src=images/19997.png width=50% height=50% > </image>
<image src=images/19998.png width=50% height=50% > </image>
<image src=images/19999.png width=50% height=50% > </image>

