<p align="center">
  <img src="images/banner.png" alt="Bannière NativeScript – INF1083" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NativeScript-9.1.2-3655FF?style=for-the-badge&logo=nativescript&logoColor=white" alt="NativeScript">
  <img src="https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular">
  <img src="https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android">
  <img src="https://img.shields.io/badge/JDK-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="JDK 21">
  <img src="https://img.shields.io/badge/Statut-Terminé-2EA44F?style=for-the-badge" alt="Statut">
</p>

<table align="center">
  <tr>
    <th>👤 Étudiant</th>
    <th>🆔 Numéro</th>
    <th>📚 Cours</th>
    <th>📅 Session</th>
  </tr>
  <tr align="center">
    <td>Walid Lahsaien</td>
    <td><b>300156615</b></td>
    <td>INF1083</td>
    <td>Automne 2026</td>
  </tr>
</table>

---

## 📑 Table des matières

1. [🎯 Objectif](#-objectif)
2. [📋 Présentation du projet](#-présentation-du-projet)
3. [📁 Structure du dépôt](#-structure-du-dépôt)
4. [🧰 Installation de l'environnement](#-installation-de-lenvironnement)
5. [🏗️ Création et exécution de l'application](#️-création-et-exécution-de-lapplication)
6. [🖼️ Preuve d'exécution (s1 et s2)](#️-preuve-dexécution-s1-et-s2)
7. [✏️ Modifications du code](#️-modifications-du-code)
8. [🧩 Difficultés rencontrées](#-difficultés-rencontrées)
9. [🧠 Ce que j'ai appris](#-ce-que-jai-appris)

---

## 🎯 Objectif

> Installer l'environnement **NativeScript**, créer et exécuter une première application mobile avec **NativeScript + Angular**, puis modifier la liste affichée par l'application.

---

## 📋 Présentation du projet

| 🔹 Élément | 🔸 Valeur |
|---|---|
| 📱 Nom de l'application | `B300156615` |
| ⚙️ Framework | NativeScript 9.1.2 avec Angular |
| 🧩 Modèle | Hello World (Angular) |
| 💻 Système | Windows 11 |
| 📲 Émulateur | Medium Phone API 37 |
| 🔧 Node.js / npm / Git | v26.13.0 / 11.20.0 / 2.51.0 |

**Versions des outils**

![Versions des outils](images/01-versions.png)

**Vérification avec `ns doctor`** : aucun problème détecté (ANDROID_HOME, adb, SDK Android, Java et JDK configurés).

![ns doctor](images/02-ns-doctor.png)

---

## 📁 Structure du dépôt

```text
2.NativeScript/300156615/
├── 📄 README.md
├── 🖼️ images/
└── 📦 B300156615/                          ← projet NativeScript
    ├── package.json
    ├── nativescript.config.ts
    ├── App_Resources/
    └── src/app/people/
        ├── person.service.ts               ← liste modifiée
        ├── person.component.html           ← titre modifié
        └── person-detail.component.html    ← page de détails en français
```

**Exécuter le code**

```cmd
cd 2.NativeScript\300156615\B300156615
npm install
ns run android
```

> [!NOTE]
> `npm install` télécharge les dépendances (le dossier `node_modules` n'est pas dans GitHub). `ns run android` compile le projet et l'installe sur l'émulateur.

---

## 🧰 Installation de l'environnement

| 🛠️ Outil | 💬 Commande / source | ✅ Vérification |
|---|---|---|
| 🍫 Chocolatey | script officiel (PowerShell administrateur) | `choco --version` |
| 🟢 Node.js LTS | `choco install nodejs-lts -y` | `node --version` |
| 📱 NativeScript CLI | `npm install -g nativescript` | `ns --version` |
| 🤖 Android Studio | developer.android.com/studio | `adb devices` |
| ☕ JDK 21 (Temurin) | `choco install temurin21 -y` | `javac -version` |

**Variables d'environnement**

```powershell
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
$p = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$p;$env:LOCALAPPDATA\Android\Sdk\platform-tools", "User")
```

`JAVA_HOME` pointe vers le JDK 21 :

```text
C:\Program Files\Eclipse Adoptium\jdk-21.0.13.9-hotspot
```

> [!TIP]
> Après chaque modification des variables d'environnement, il faut **fermer et rouvrir PowerShell**.

---

## 🏗️ Création et exécution de l'application

```mermaid
flowchart LR
    A[🧰 Installer<br/>Node, Java, SDK] --> B[🩺 ns doctor]
    B --> C[📱 ns create]
    C --> D[📲 Démarrer<br/>l'émulateur]
    D --> E[🚀 ns run android]
    E --> F[✅ Application<br/>affichée]
    style A fill:#3655FF,color:#fff,stroke:#fff
    style B fill:#8957e5,color:#fff,stroke:#fff
    style C fill:#DD0031,color:#fff,stroke:#fff
    style D fill:#ED8B00,color:#fff,stroke:#fff
    style E fill:#1f6feb,color:#fff,stroke:#fff
    style F fill:#2EA44F,color:#fff,stroke:#fff
```

**Création du projet**

```cmd
ns create B300156615
```

J'ai choisi **Angular** et le modèle **Hello World**.

![Projet créé](images/08-projet-cree.png)

**Démarrage de l'émulateur et vérification**

```cmd
%ANDROID_HOME%\emulator\emulator -avd Medium_Phone_API_37.0
adb devices
```

![Émulateur](images/04-emulateur.png)
![adb devices](images/05-adb-devices.png)

**Compilation et exécution**

```cmd
cd B300156615
ns run android
```

---

## 🖼️ Preuve d'exécution (s1 et s2)

Pour valider l'environnement, j'ai aussi créé un projet de test avec le modèle TypeScript :

```powershell
ns create MonApp --ts
cd MonApp
ns run android
```

<table>
  <tr>
    <th align="center">🟦 s1 – Build compilé et émulateur démarré</th>
    <th align="center">🟩 s2 – Application en cours d'exécution</th>
  </tr>
  <tr>
    <td align="center"><img src="images/s1.png" alt="s1 : build Webpack réussi et émulateur Android" width="100%"></td>
    <td align="center"><img src="images/s2.png" alt="s2 : application MonApp avec le bouton TAP" width="100%"></td>
  </tr>
  <tr>
    <td>✅ Webpack compilé avec succès, projet préparé pour Android, émulateur détecté par <code>adb</code>.</td>
    <td>✅ L'application affiche le bouton <b>TAP</b> et le compteur <i>30 taps left</i>.</td>
  </tr>
</table>

> [!IMPORTANT]
> L'application s'est installée correctement mais ne s'est pas lancée toute seule. Je l'ai démarrée avec la commande suivante :

```powershell
adb shell monkey -p org.nativescript.MonApp -c android.intent.category.LAUNCHER 1
```

---

## ✏️ Modifications du code

| 📄 Fichier | 🔧 Modification |
|---|---|
| `src/app/people/person.service.ts` | liste modifiée |
| `src/app/people/person.component.html` | titre modifié |
| `src/app/people/person-detail.component.html` | page de détails en français |

---

## 🧩 Difficultés rencontrées

| ❌ Problème | 🔍 Cause | ✅ Solution |
|---|---|---|
| `adb` non reconnu | PATH non rafraîchi | Fermer et rouvrir PowerShell |
| Projet créé dans un dossier `~` | `~` ne fonctionne pas dans `cmd.exe` | Utiliser PowerShell et `$HOME` |
| `Unsupported class file major version 69` | Gradle utilisait Java 25 | Installer JDK 21 et corriger `JAVA_HOME` |
| `javac` introuvable | `JAVA_HOME` pointait vers un chemin inexistant | Utiliser le vrai nom du dossier du JDK |
| `Application ... is not running` | L'app installée ne s'était pas lancée | Commande `adb shell monkey` |

---

## 🧠 Ce que j'ai appris

- 🔧 NativeScript a besoin de **Node.js**, du **SDK Android** et d'un **JDK compatible** (17 ou 21).
- 🩺 `ns doctor` sert à diagnostiquer l'environnement.
- 🔁 Les variables d'environnement ne s'appliquent qu'aux **nouvelles** fenêtres.
- 🚀 `ns run android` compile, installe et lance l'application sur l'émulateur.

---

<p align="center">
  <i>Rapport rédigé par <b>300156615</b> · INF1083 – Collège Boréal</i>
</p>
