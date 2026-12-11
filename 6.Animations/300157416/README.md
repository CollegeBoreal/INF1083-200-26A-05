# 🤡 Animations — INF1083

👤 **Younes Lounis** · 🆔 **300157416** · :octocat: [@lounisyounes](https://github.com/lounisyounes)
Collège Boréal · INF1083 — Développement d'applications · Automne 2026

---

## 🎯 Objectif

Réaliser deux types d'animations dans une application **NativeScript Angular** à tiroir (*drawer*) :

- 🅰️ **Déclarative** (*CSS Animation*) dans le composant **Home**
- 🅱️ **Impérative** (dans le code TypeScript) dans le composant **Browse**, puis **l'améliorer**

Projet réalisé : **`b300157416`**

```text
6.Animations/300157416/
├── README.md
├── images/
└── b300157416/                           ← projet NativeScript (template drawer-navigation-ng)
    └── src/app/
        ├── home/
        │   ├── home.component.html           ← Button {N}
        │   ├── home.component.scss           ← @keyframes bgAnimation
        │   └── home.component.ts             ← styleUrls
        └── browse/
            ├── browse.component.html         ← AbsoluteLayout + Image #cible + boutons
            └── browse.component.ts           ← animate() + animateAmelioree()
```

## ▶️ Exécuter le projet

```powershell
cd 6.Animations\300157416\b300157416
npm install
ns run android
```

Ouvrir le menu ☰ (en haut à gauche) puis **Browse** pour l'animation impérative.

---

## 🚀 1. Création du projet

```powershell
ns create b300157416 --template @nativescript/template-drawer-navigation-ng
cd b300157416
code .
```

---

## 🅰️ 2. Animation déclarative (CSS) — `Home`

`home.component.html` :

```html
<Button text="{N}" class="background"></Button>
```

`home.component.scss` :

```css
@keyframes bgAnimation {
  from { background-color: red; }
  to { background-color: green; }
}

.background {
  animation-name: bgAnimation;
  animation-duration: 2s;
  animation-fill-mode: forwards;
}
```

`home.component.ts` :

```typescript
@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
```

| Pendant l'animation | Fin (vert) |
|:---:|:---:|
| <img src="images/01-css-debut.png" width="230" alt="Animation CSS"> | <img src="images/02-css-fin.png" width="230" alt="Fin animation CSS"> |

---

## 🅱️ 3. Animation impérative — `Browse`

`browse.component.html` :

```html
<AbsoluteLayout width="300" height="300" class="bg-primary m-15" borderRadius="20">
  <Image #cible src="res://logo" width="100" height="100" class="img-rounded"></Image>
</AbsoluteLayout>

<Button text="Animate" (tap)="animate(cible)" [isEnabled]="!enCours" class="btn btn-primary btn-active"></Button>
<Button text="Animation améliorée" (tap)="animateAmelioree(cible)" [isEnabled]="!enCours" class="btn btn-primary btn-active"></Button>

<Label [text]="etat" textWrap="true" class="text-center m-15"></Label>
```

> ⚠️ L'exemple utilise `res://icon`, qui **n'existe pas** dans le modèle NativeScript 9 (*Missing Image with resourceID: res://icon*). J'utilise **`res://logo`**, présent dans `App_Resources/Android/src/main/res/drawable-*/logo.png`.

### Animation originale

```typescript
animate(cible: View | HTMLElement) {
  const view = cible as View
  let duration = 300
  view.animate({ opacity: 0, duration: duration })
    .then(() => view.animate({ opacity: 1, duration: duration }))
    .then(() => view.animate({ translate: { x: 200, y: 200 }, duration: duration }))
    .then(() => view.animate({ translate: { x: 0, y: 0 }, duration: duration }))
    .then(() => view.animate({ scale: { x: 5, y: 5 }, duration: duration }))
    .then(() => view.animate({ scale: { x: 1, y: 1 }, duration: duration }))
    .then(() => view.animate({ rotate: 180, duration: duration }))
    .then(() => view.animate({ rotate: 0, duration: duration }))
    .then(() => console.log('Animation finished'))
    .catch((e) => console.log(e.message))
}
```

> 💡 Le compilateur Angular type `#cible` comme `HTMLElement` : le paramètre est donc `View | HTMLElement`, puis converti en `View`.

<img src="images/03-browse.png" width="230" alt="Page Browse">

<img src="images/04-animate-originale.png" width="100%" alt="Images de l'animation originale">

---

## 🥇 4. Animation impérative améliorée

```typescript
async animateAmelioree(cible: View | HTMLElement) {
  const view = cible as View
  const boite = view.parent as View

  // 1. Tour des 4 coins avec une courbe douce
  for (const coin of [{ x: 200, y: 0 }, { x: 200, y: 200 }, { x: 0, y: 200 }, { x: 0, y: 0 }]) {
    await view.animate({ translate: coin, duration: 350, curve: CoreTypes.AnimationCurve.easeInOut })
  }

  // 2. En parallèle : zoom + rotation 360° + la boîte devient verte
  await Promise.all([
    view.animate({ scale: { x: 2, y: 2 }, rotate: 360, translate: { x: 100, y: 100 }, duration: 800, curve: CoreTypes.AnimationCurve.easeOut }),
    boite.animate({ backgroundColor: new Color('#16a34a'), duration: 800 }),
  ])

  // 3. Retour avec un effet de rebond (spring)
  await Promise.all([
    view.animate({ scale: { x: 1, y: 1 }, rotate: 0, translate: { x: 0, y: 0 }, duration: 900, curve: CoreTypes.AnimationCurve.spring }),
    boite.animate({ backgroundColor: new Color('#3a53ff'), duration: 900 }),
  ])

  // 4. Clignotement final (3 fois)
  for (let i = 0; i < 3; i++) {
    await view.animate({ opacity: 0.2, duration: 150 })
    await view.animate({ opacity: 1, duration: 150 })
  }
  console.log('Animation améliorée terminée')
}
```

| Amélioration | Comment |
|---|---|
| Courbes d'accélération | `CoreTypes.AnimationCurve.easeInOut`, `easeOut`, `spring` |
| Animations en parallèle | `Promise.all([...])` : le logo et la boîte bougent en même temps |
| Plusieurs propriétés à la fois | `scale` + `rotate` + `translate` dans un seul `animate()` |
| Couleur animée | `backgroundColor` de la boîte (bleu → vert → bleu) |
| Code lisible | `async` / `await` au lieu d'une longue chaîne de `.then()` |
| Boutons désactivés pendant l'animation | `[isEnabled]="!enCours"` évite de lancer deux animations en même temps |
| État affiché | *Animation améliorée en cours…* / *terminée ✔* |

<img src="images/05-animation-amelioree.png" width="100%" alt="Images de l'animation améliorée">

---

## 🖥️ 5. Console

<img src="images/06-console.png" width="800" alt="Console">

```text
JS: CONSOLE LOG: Animation originale en cours…
JS: CONSOLE LOG: Animation finished
JS: CONSOLE LOG: Animation améliorée en cours…
JS: CONSOLE LOG: Animation améliorée terminée
```

> 💡 Les images des animations sont tirées d'un enregistrement vidéo de l'émulateur (`adb shell screenrecord`).

---

## 📚 Références

- [NativeScript — Animations](https://docs.nativescript.org/guide/animations)
- [NativeScript — CSS Animations](https://docs.nativescript.org/guide/animations#css-animations)
