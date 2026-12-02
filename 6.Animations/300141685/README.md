# 🤡 Animations — NativeScript + Angular

![NativeScript](https://img.shields.io/badge/NativeScript-9-65ADF1?logo=nativescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![SCSS](https://img.shields.io/badge/Styles-SCSS-CC6699?logo=sass&logoColor=white)
![Android](https://img.shields.io/badge/Plateforme-Android-3DDC84?logo=android&logoColor=white)

| | |
|---|---|
| 👤 **Étudiant** | Souleymane Barry |
| 🆔 **Numéro** | 300141685 |
| 📚 **Cours** | INF1083 — Programmation mobile (Collège Boréal) |
| 📱 **Projet** | `b300141685` |

---

## 📝 Résumé

Dans ce laboratoire, je présente les **deux types d'animations** de NativeScript :

| Type | Où ? | Comment ça marche |
|------|------|-------------------|
| 🅰️ **Déclarative** (CSS Animation) | Page **Home** | L'animation est décrite dans un fichier **SCSS** avec `@keyframes` |
| 🅱️ **Impérative** | Page **Browse** | L'animation est lancée **dans le code TypeScript** du composant avec `view.animate()` |

---

## 🚀 Création du projet

J'ai utilisé le patron **Tiroirs (drawer), Angular et SaSS** :

```powershell
cd 6.Animations\300141685
ns create b300141685 --template @nativescript/template-drawer-navigation-ng
cd b300141685
ns run android
```

---

## 🅰️ Declarative Animation (CSS Animation) — composant Home

### 1. Gabarit `home.component.html`

J'ai remplacé la ligne `<!-- Page content goes here -->` par un bouton :

```html
<Button text="{N}" class="background"></Button>
```

### 2. Nouveau fichier de styles `home.component.scss`

```scss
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

- `@keyframes` décrit les **étapes** de l'animation : de **rouge** (`from`) à **vert** (`to`).
- `animation-duration: 2s` : l'animation dure **2 secondes**.
- `animation-fill-mode: forwards` : le bouton **reste vert** à la fin.

### 3. Classe `home.component.ts`

J'ai ajouté la propriété `styleUrls` pour relier le fichier SCSS au composant :

```typescript
@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
```

### 💡 Résultat

| Au démarrage (rouge 🔴) | Après 2 secondes (vert 🟢) |
|:---:|:---:|
| <img src="images/01-home-rouge.png" width="250"> | <img src="images/02-home-vert.png" width="250"> |

---

## 🅱️ Imperative Animation — composant Browse

### 1. Gabarit `browse.component.html`

```html
<StackLayout>
  <AbsoluteLayout width="300" height="300" class="bg-primary m-15" borderRadius="20">
    <Image #cible src="res://logo" class="img-rounded"></Image>
  </AbsoluteLayout>
  <Button text="Animate" (tap)="animate(cible)" class="btn btn-primary btn-active"></Button>
</StackLayout>
```

- `#cible` est une **variable de référence** : elle donne accès à l'image depuis le code.
- Au clic, le bouton appelle `animate(cible)`.

### 2. Méthode `animate(view: View)` dans `browse.component.ts`

```typescript
animate(view: View) {
  let duration = 300
  view.animate({ opacity: 0, duration: duration })                            // 1. disparaît
    .then(() => view.animate({ opacity: 1, duration: duration }))             // 2. réapparaît
    .then(() => view.animate({ translate: { x: 200, y: 200 }, duration }))    // 3. se déplace
    .then(() => view.animate({ translate: { x: 0, y: 0 }, duration }))        // 4. revient
    .then(() => view.animate({ scale: { x: 5, y: 5 }, duration }))            // 5. grossit ×5
    .then(() => view.animate({ scale: { x: 1, y: 1 }, duration }))            // 6. taille normale
    .then(() => view.animate({ rotate: 180, duration }))                      // 7. tourne
    .then(() => view.animate({ rotate: 0, duration }))                        // 8. revient
    .then(() => console.log('Animation finished'))
    .catch((e) => console.log(e.message))
}
```

Chaque `.then()` attend la **fin** de l'animation précédente (**Promise**). Les 8 étapes s'enchaînent donc **l'une après l'autre**, en 2,4 secondes au total (8 × 300 ms).

### 💡 Résultat

| Avant | Pendant l'animation | Console |
|:---:|:---:|:---:|
| <img src="images/03-browse.png" width="250"> | <img src="images/04-browse-animation.png" width="250"> | <img src="images/05-console.png" width="250"> |

---

## 🧠 Ce que j'ai appris

| | Déclarative (CSS) | Impérative (code) |
|---|---|---|
| **Écrite dans** | Fichier `.scss` | Fichier `.ts` |
| **Démarre** | Automatiquement, au chargement | Quand on l'appelle (ex. un clic) |
| **Idéale pour** | Effets simples (couleurs, apparition) | Suites d'animations, réactions aux gestes |
| **Contrôle** | Moins de contrôle | Contrôle total (enchaînement, erreurs) |

---

## ⚙️ Note de version

Le laboratoire a été fait avec **NativeScript 9** et **Angular 22** (le README du cours utilise `tns v7`). Le patron `template-drawer-navigation-ng` reste le même. Seule différence : les composants ont la propriété `standalone: false`, car ils sont déclarés dans des **modules** (`home.module.ts`, `browse.module.ts`).

---

## 📚 Références

- [Using Angular Animations in NativeScript](https://nativescripting.com/posts/using-angular-animations-in-nativescript)
- [Animations using Angular Directives](https://nativescripting.com/posts/animations-using-angular-directives)
- [NativeScript — Gestures](https://v7.docs.nativescript.org/angular/ui/ng-components/gestures)
