# 🚦 Mon Garage — Animations

| | |
|---|---|
| **Étudiant** | Madjid Bouamara |
| **Matricule** | 300157424 |
| **Cours** | INF1083 — Développement d'applications |
| **Laboratoire** | 6.Animations |
| **Projet** | [`b300157424`](b300157424) |

---

## 🎯 Objectif

Découvrir les deux façons d'animer une application **NativeScript + Angular** :

| Type | Où est l'animation ? | Page de mon application |
|---|---|---|
| **Déclarative** (CSS Animation) | dans un fichier de styles `.scss` avec `@keyframes` | **Mon Garage** (Home) |
| **Impérative** | dans le code TypeScript avec `view.animate()` | **Essai routier** (Browse) |

J'ai gardé le thème de mon garage : un feu de circulation, une route et une voiture qui fait un essai routier.

---

## 🫵 Résultat

| 1. Animations CSS | 2. Feu vert : la voiture démarre | 3. Essai terminé |
|---|---|---|
| ![CSS](images/1-css-mon-garage.png) | ![Feu vert](images/2-feu-vert.png) | ![Terminé](images/3-essai-termine.png) |

---

## 🚀 1. Création du projet

```powershell
cd INF1083-200-26A-05\6.Animations\300157424
ns create b300157424 --template @nativescript/template-drawer-navigation-ng
cd b300157424
ns run android
```

Le modèle *drawer navigation* crée un menu latéral (☰) avec les pages Home, Browse, Search, Featured et Settings.

---

## 🅰️ 2. Animation déclarative (CSS) — page Home

### `home.component.ts`

On relie la feuille de style au composant avec `styleUrls` :

```typescript
@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
```

### `home.component.html`

```xml
<Button text="{N}" class="background"></Button>

<AbsoluteLayout height="120" class="route">
  <Label text="🚙" class="defile" left="0" top="30"></Label>
</AbsoluteLayout>

<GridLayout columns="*, *">
  <Label col="0" text="🔧" class="tourne"></Label>
  <Label col="1" text="🅿️" class="pulse"></Label>
</GridLayout>

<Label text="Le garage est ouvert" class="clignote"></Label>
```

### `home.component.scss` — 5 animations CSS

```scss
/* 1. Feu de circulation : rouge -> orange -> vert (une seule fois) */
@keyframes bgAnimation {
  0% { background-color: red; }
  50% { background-color: orange; }
  100% { background-color: green; }
}
.background {
  animation-name: bgAnimation;
  animation-duration: 3s;
  animation-fill-mode: forwards;   /* garde la dernière couleur (vert) */
}

/* 2. La voiture défile sur la route sans fin */
@keyframes defiler {
  from { transform: translate(380, 0); }
  to { transform: translate(-90, 0); }
}
.defile {
  animation-name: defiler;
  animation-duration: 3s;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}

/* 3. La clé tourne */
@keyframes tourner {
  from { transform: rotate(0); }
  to { transform: rotate(360); }
}

/* 4. Le panneau P grossit et rétrécit */
@keyframes pulser {
  from { transform: scale(1, 1); }
  to { transform: scale(1.4, 1.4); }
}
.pulse {
  animation-iteration-count: infinite;
  animation-direction: alternate;  /* aller puis retour */
}

/* 5. Le texte clignote */
@keyframes clignote {
  from { opacity: 1; }
  to { opacity: 0.2; }
}
```

| Propriété CSS | Rôle |
|---|---|
| `@keyframes` | Définit les étapes de l'animation (`from` / `to` ou en pourcentages). |
| `animation-duration` | Durée d'un cycle. |
| `animation-fill-mode: forwards` | Garde l'état final après l'animation. |
| `animation-iteration-count: infinite` | Répète l'animation sans arrêt. |
| `animation-direction: alternate` | Joue l'animation à l'endroit puis à l'envers. |
| `animation-timing-function: linear` | Vitesse constante (utile pour une rotation ou un défilement). |

---

## 🅱️ 3. Animation impérative (code) — page Browse

### `browse.component.html`

Les vues à animer sont marquées avec une **référence de template** (`#voiture`, `#rouge`...) et passées à la méthode :

```xml
<AbsoluteLayout width="360" height="260" class="scene">
  <Label #soleil text="☀️" fontSize="40" left="290" top="10"></Label>

  <StackLayout left="20" top="15" width="44" class="poteau">
    <Label #rouge class="lumiere" backgroundColor="#4a0000"></Label>
    <Label #orange class="lumiere" backgroundColor="#4a3000"></Label>
    <Label #vert class="lumiere" backgroundColor="#003a00"></Label>
  </StackLayout>

  <Label left="0" top="170" width="360" height="90" backgroundColor="#444444"></Label>
  <Label #voiture text="🚗" fontSize="56" left="270" top="150"></Label>
</AbsoluteLayout>

<Button text="Animate" (tap)="animate(voiture, rouge, orange, vert, soleil)"></Button>
<Button text="Klaxon 📢" (tap)="klaxonner(voiture)"></Button>
<Label [text]="etat"></Label>
```

### `browse.component.ts`

`view.animate()` retourne une **Promise**. Avec `await`, chaque étape attend la fin de la précédente : c'est plus lisible qu'une longue chaîne de `.then()`.

```typescript
async animate(voiture: any, rouge: any, orange: any, vert: any, soleil: any) {
  const allumer = (v: View, couleur: string) =>
    v.animate({ backgroundColor: new Color(couleur), duration: 250 })

  // Le soleil tourne pendant toute la scène (sans attendre)
  soleil.animate({ rotate: 360, duration: 6000, curve: CoreTypes.AnimationCurve.linear })

  // 1. Feu tricolore
  await allumer(rouge, 'red')
  await pause(900)
  await Promise.all([allumer(rouge, '#4a0000'), allumer(orange, 'orange')])
  await pause(700)
  await Promise.all([allumer(orange, '#4a3000'), allumer(vert, '#00e000')])

  // 2. Le moteur vibre
  for (let i = 0; i < 4; i++) {
    await voiture.animate({ translate: { x: -4, y: 0 }, duration: 50 })
    await voiture.animate({ translate: { x: 4, y: 0 }, duration: 50 })
  }

  // 3. Accélération
  await voiture.animate({ translate: { x: -120, y: 0 }, duration: 900, curve: CoreTypes.AnimationCurve.easeIn })

  // 4. Dos d'âne : saut + rotation
  await voiture.animate({ translate: { x: -160, y: -40 }, rotate: -15, duration: 250 })
  await voiture.animate({ translate: { x: -200, y: 0 }, rotate: 0, duration: 250 })

  // 5. Freinage
  await voiture.animate({ translate: { x: -250, y: 0 }, duration: 600, curve: CoreTypes.AnimationCurve.easeOut })

  // 6. Retour au départ
  await voiture.animate({ opacity: 0, duration: 300 })
  await voiture.animate({ translate: { x: 0, y: 0 }, duration: 0 })
  await allumer(vert, '#003a00')
  await voiture.animate({ opacity: 1, scale: { x: 1.5, y: 1.5 }, duration: 400 })
  await voiture.animate({ scale: { x: 1, y: 1 }, duration: 300 })

  console.log('Animation finished')
}
```

### Les propriétés animées

| Propriété | Utilisée pour |
|---|---|
| `backgroundColor` | Allumer et éteindre les lumières du feu. |
| `translate` | Faire rouler et sauter la voiture. |
| `rotate` | Pencher la voiture sur le dos d'âne, faire tourner le soleil. |
| `scale` | Faire grossir la voiture (retour et klaxon). |
| `opacity` | Faire disparaître et réapparaître la voiture. |
| `curve` | `easeIn` pour accélérer, `easeOut` pour freiner, `linear` pour le soleil. |
| `Promise.all([...])` | Lancer deux animations **en même temps** (éteindre une lumière et allumer la suivante). |

La méthode `klaxonner()` fait grossir la voiture puis la fait trembler (`rotate` de +12° à -12°, trois fois).

---

## 💡 4. Problèmes rencontrés

| Problème | Solution |
|---|---|
| Dans l'exemple du cours, l'image `res://icon` n'existe pas dans tous les projets (« Missing Image with resourceID »). | J'anime un `Label` qui contient un emoji 🚗 : il n'y a aucune ressource à fournir. |
| Erreur `TS2345` : Angular considère `#voiture` comme un élément HTML et non comme une `View` NativeScript. | Les paramètres de `animate()` sont reçus en `any`, puis utilisés comme des `View`. |
| Le message sous les boutons ne se mettait pas toujours à jour pendant l'animation. | La mise à jour se fait dans `NgZone.run()` suivi de `ChangeDetectorRef.detectChanges()`. |
| Deux appuis rapides sur ANIMATE lançaient deux animations en même temps. | Une variable `enCours` bloque un deuxième lancement tant que le premier n'est pas fini. |

---

## ✅ Conclusion

L'animation **déclarative** est idéale pour des effets simples et répétitifs : il suffit d'écrire du CSS. L'animation **impérative** donne plus de contrôle : on peut enchaîner des étapes, attendre la fin de chacune (`await`), en lancer plusieurs en parallèle (`Promise.all`) et réagir aux actions de l'utilisateur.
