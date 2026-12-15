# TP 6 – Animations

**Étudiant :** Ahmed Islam Belkacemi  
**Numéro étudiant :** 300147065  

## Objectif

Ce travail pratique permet d'expérimenter deux types d'animations dans une application NativeScript avec Angular :

- Animation déclarative avec CSS
- Animation impérative avec TypeScript

## 1. Animation déclarative

Dans la page **Home**, une animation CSS est appliquée au bouton `{N}`.

L'animation change progressivement la couleur d'arrière-plan du bouton :

- Rouge au début
- Vert à la fin
- Durée : 2 secondes

La propriété `animation-fill-mode: forwards` permet de conserver la couleur verte après la fin de l'animation.

## 2. Animation impérative

Dans la page **Browse**, le bouton **Animate** déclenche une série d'animations sur l'élément cible.

Les animations sont exécutées dans l'ordre suivant :

1. Modification de l'opacité
2. Translation
3. Agrandissement et réduction avec `scale`
4. Rotation à 180 degrés
5. Retour à la position initiale

À la fin de la séquence, le message suivant est affiché dans la console :

```text
Animation finished
```

## Captures d'écran

### Animation déclarative – Home

![Animation déclarative](images/01-animation-declarative.png)

### Animation impérative – Browse

![Animation impérative](images/02-animation-imperative.png)

## Résultat

Les deux types d'animations demandés ont été intégrés et testés avec succès dans l'application NativeScript.