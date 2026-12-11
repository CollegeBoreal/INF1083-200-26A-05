# 📱 NativeScript — INF1083

👤 **Younes Lounis** · 🆔 **300157416** · :octocat: [@lounisyounes](https://github.com/lounisyounes)
Collège Boréal · INF1083 — Développement d'applications · Automne 2026

---

## 🎯 Objectif

Créer une première application mobile **NativeScript avec Angular** (modèle *Hello World*), l'exécuter sur un émulateur Android, puis **remplacer la liste originale** (*Computer Scientists*) par une nouvelle liste.

Projet réalisé : **`B300157416`**

```text
2.NativeScript/300157416/
├── README.md
├── images/
│   ├── 01-liste.png
│   └── 02-details.png
└── B300157416/                      ← projet NativeScript (Angular, Hello World)
    └── src/app/people/
        ├── person.service.ts            ← nouvelle liste
        ├── person.component.html        ← nouveau titre
        └── person-detail.component.html ← page de détails en français
```

---

## ▶️ Exécuter le projet

```powershell
cd 2.NativeScript\300157416\B300157416
npm install
ns run android
```

---

## 🛠️ 1. Environnement (Windows)

| Outil | Version |
|---|---|
| 🟢 Node.js | 26 |
| 🚀 NativeScript CLI | 9.1.2 |
| ☕ Java JDK (Microsoft OpenJDK) | 17 |
| 🤖 Android SDK / Émulateur | API 37 — Medium Phone |

Vérifier l'installation :

```powershell
ns doctor android
```

> 💡 Gradle ne supporte pas le JDK 25 : il faut utiliser le **JDK 17** (`JAVA_HOME`).

```powershell
winget install --id Microsoft.OpenJDK.17 -e
$env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-17.0.21.103-hotspot"
```

---

## 🚀 2. Création du projet

```powershell
ns create B300157416
```

Options choisies :

- Style : **Angular**
- Modèle : **Hello World**

```powershell
cd B300157416
```

---

## ▶️ 3. Exécution sur l'émulateur Android

```powershell
ns run android
```

---

## ✏️ 4. Modification de la liste

La liste originale *Computer Scientists* a été remplacée par une liste de **créateurs de langages et de frameworks** dans `src/app/people/person.service.ts` :

| # | Nom | Réalisations |
|---|---|---|
| 1 | Brendan Eich | JavaScript, Mozilla |
| 2 | Anders Hejlsberg | TypeScript, C#, Turbo Pascal |
| 3 | Miško Hevery | AngularJS, Qwik |
| 4 | Jordan Walke | React |
| 5 | Evan You | Vue.js, Vite |
| 6 | Rich Harris | Svelte, Rollup |
| 7 | Ryan Dahl | Node.js, Deno |
| 8 | James Gosling | Java |
| 9 | Chris Lattner | Swift, LLVM |
| 10 | Guido van Rossum | Python |
| 11 | Rasmus Lerdorf | PHP |
| 12 | Yukihiro Matsumoto | Ruby |

Exemple d'élément :

```typescript
{ id: 2, name: 'Anders Hejlsberg', nationality: 'Danoise',
  notableAchievements: ['Créateur de TypeScript', 'Architecte principal de C#', 'Créateur de Turbo Pascal'] },
```

Le titre de la page (`person.component.html`) et les libellés de la page de détails (`person-detail.component.html`) ont aussi été traduits en français.

---

## 🖼️ 5. Résultats

| Liste | Détails |
|:---:|:---:|
| <img src="images/01-liste.png" width="300" alt="Nouvelle liste"> | <img src="images/02-details.png" width="300" alt="Page de détails"> |

---

## 📚 Références

- [NativeScript](https://nativescript.org)
- [NativeScript + Angular](https://docs.nativescript.org/guide/frameworks/angular)
