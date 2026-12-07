# Laboratoire 6 – Animations NativeScript Angular

**Étudiante :** Hana Rekhila  
**Matricule :** 300155466  
**GitHub :** rekhilahana34-tech  
**Cours :** INF1083 – Développement d'applications  
**Session :** Automne 2026

## 1. Introduction

Ce laboratoire porte sur les animations dans une
application mobile avec NativeScript Angular.

## 2. Objectifs

- Comprendre les animations déclaratives avec CSS.
- Utiliser les animations impératives avec TypeScript.
- Modifier la couleur, la position et la taille
  des éléments d'une application.
- Améliorer les interactions avec l'utilisateur.

## 3. Création du projet

Les commandes nécessaires pour créer et lancer
le projet sont les suivantes :

```bash
ns create b300155466 --template @nativescript/template-drawer-navigation-ng
cd b300155466
ns run android
```

### Illustration de la création du projet

![Simulation de création du projet](images/creation-projet.png)

## 4. Animation déclarative – Page Home

Cette animation permet de modifier automatiquement
la couleur d'un bouton du rouge au vert pendant
une durée de deux secondes.

### Fichier home.component.html

```html
<GridLayout class="page__content">
    <Button text="{N}" class="background"></Button>
</GridLayout>
```

### Fichier home.component.scss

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
    width: 200;
    height: 200;
    border-radius: 100;
    font-size: 48;
    color: white;
}
```

### Configuration du composant Home

```typescript
@Component({
    standalone: false,
    selector: 'Home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
})
```

### Explication

- keyframes : définit les étapes de l'animation.
- animation-duration : définit la durée.
- animation-fill-mode : conserve la couleur finale.
- border-radius : permet d'obtenir un bouton rond.

### Exemple du résultat attendu

Image provenant du travail de Rayan Lounis.

![Animation CSS](images/animation-css.png)

## 5. Animation impérative – Page Browse

Cette animation utilise la méthode animate()
de NativeScript pour appliquer plusieurs effets
à une image.

### Fichier browse.component.html

```html
<StackLayout>
    <AbsoluteLayout width="300"
                    height="300"
                    class="bg-primary m-15"
                    borderRadius="20">

        <Image #cible
               src="~/assets/hana.png"
               width="120"
               height="120"
               left="90"
               top="90">
        </Image>

    </AbsoluteLayout>

    <Button text="Animate"
            (tap)="animate(cible)"
            class="btn btn-primary">
    </Button>
</StackLayout>
```

### Fichier browse.component.ts

Importer View depuis NativeScript :

```typescript
import { View } from '@nativescript/core';
```

Ajouter cette méthode dans BrowseComponent :

```typescript
animate(cible: unknown) {

    const view = cible as View;
    const duration = 300;

    view.animate({ opacity: 0, duration })

        .then(() => view.animate({
            opacity: 1, duration
        }))

        .then(() => view.animate({
            translate: { x: 200, y: 200 },
            duration
        }))

        .then(() => view.animate({
            translate: { x: 0, y: 0 },
            duration
        }))

        .then(() => view.animate({
            scale: { x: 5, y: 5 },
            duration
        }))

        .then(() => view.animate({
            scale: { x: 1, y: 1 },
            duration
        }))

        .then(() => view.animate({
            rotate: 180, duration
        }))

        .then(() => view.animate({
            rotate: 0, duration
        }))

        .then(() => {
            console.log('Animation finished');
        })

        .catch(e => {
            console.log(e.message);
        });
}
```

## 6. Explication des animations

| Propriété | Effet |
|-----------|-------|
| opacity | Disparition et réapparition |
| translate | Déplacement de l'image |
| scale | Agrandissement et réduction |
| rotate | Rotation de l'image |
| duration | Durée de l'animation |

Chaque étape dure 300 millisecondes.

## 7. Illustrations de la page Browse

### Avant l'animation

![Simulation de la page Browse](images/browse.png)

### Pendant l'animation

![Simulation de l'agrandissement](images/animation-image.png)

## 8. Vérification

Le message Animation finished doit apparaître
dans la console lorsque toutes les animations
sont terminées.

Les illustrations présentent les résultats attendus.
L'exécution et les tests réels restent à valider.

## 9. Conclusion

Ce laboratoire permet de comprendre la différence
entre les animations déclaratives avec CSS et
les animations impératives avec TypeScript.

Ces animations permettent de rendre une application
mobile plus dynamique et interactive.
