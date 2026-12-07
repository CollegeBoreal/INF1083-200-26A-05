# Laboratoire 6 – Animations NativeScript Angular

**Étudiante :** Hana Rekhila  
**Matricule :** 300155466  
**GitHub :** rekhilahana34-tech  
**Cours :** INF1083 – Développement d'applications  
**Session :** Automne 2026

## 1. Objectif

L'objectif de ce laboratoire est de découvrir les animations
dans une application NativeScript Angular.

- Animation déclarative avec CSS.
- Animation impérative avec TypeScript.

## 2. Création du projet

```bash
ns create b300155466 --template @nativescript/template-drawer-navigation-ng
cd b300155466
ns run android
```

## 3. Animation déclarative – Home

Cette animation permet de changer la couleur
d'un bouton du bleu au violet en deux secondes.

### Code HTML

```html
<GridLayout class="page__content">
    <Button text="{N}" class="background"></Button>
</GridLayout>
```

### Code SCSS

```scss
@keyframes bgAnimation {
    from { background-color: blue; }
    to { background-color: purple; }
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

### Résultat attendu

![Animation CSS](images/animation-css.png)

## 4. Animation impérative – Browse

Cette animation utilise la méthode animate()
pour appliquer plusieurs effets à une image.

### Code TypeScript

```typescript
animate(cible: unknown) {
    const view = cible as View;
    const duration = 300;

    view.animate({ opacity: 0, duration })
        .then(() => view.animate({ opacity: 1, duration }))
        .then(() => view.animate({
            translate: { x: 200, y: 200 }, duration
        }))
        .then(() => view.animate({
            translate: { x: 0, y: 0 }, duration
        }))
        .then(() => view.animate({
            scale: { x: 5, y: 5 }, duration
        }))
        .then(() => view.animate({
            scale: { x: 1, y: 1 }, duration
        }))
        .then(() => view.animate({ rotate: 180, duration }))
        .then(() => view.animate({ rotate: 0, duration }))
        .then(() => console.log('Animation finished'))
        .catch(e => console.log(e.message));
}
```

### Les effets de l'animation

- Disparition et réapparition.
- Déplacement de l'image.
- Agrandissement et réduction.
- Rotation de l'image.

### Page Browse

![Page Browse](images/browse.png)

### Image pendant l'animation

![Animation image](images/animation-image.png)

## 5. Vérification dans la console

Le message Animation finished indique que
l'animation est terminée.

![Console](images/console.png)

## 6. Conclusion

Ce laboratoire permet de comprendre la différence
entre les animations déclaratives et impératives
et leur utilité dans une application mobile.
## Illustrations du laboratoire

### 1. Création du projet NativeScript

![Simulation de création du projet](images/creation-projet.png)

### 2. Animation déclarative CSS

Exemple de résultat provenant du travail de Rayan Lounis.

![Animation CSS](images/animation-css.png)

### 3. Page Browse avant l'animation

![Simulation de la page Browse](images/browse.png)

### 4. Agrandissement de l'image

![Simulation de l'animation](images/animation-image.png)

## Conclusion

Ce laboratoire permet de comprendre les animations
déclaratives avec CSS et les animations impératives
avec TypeScript.

Les simulations illustrent les résultats attendus.
Les tests réels restent à valider.
