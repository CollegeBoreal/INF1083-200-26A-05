# 📱 NativeScript — INF1083

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Programme :** Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  
**Session :** Automne 2026  

---

## 🎯 Objectif

Créer ma première application mobile **NativeScript avec Angular**, puis la compiler et l'exécuter sur un émulateur Android.

Projet réalisé : **`B300154023`**

---

## 📁 Structure du travail

```text
2.NativeScript/300154023/
├── README.md
├── images/
│   ├── 01-application-liste.png
│   ├── 02-application-detail.png
│   ├── 03-environnement.png
│   └── 04-ns-run-android.png
└── B300154023/
    ├── App_Resources/
    ├── src/
    ├── nativescript.config.ts
    ├── package.json
    ├── tsconfig.json
    └── webpack.config.js
```

Les dossiers `node_modules/`, `platforms/` et `hooks/` sont générés automatiquement et sont exclus par le fichier `.gitignore` du projet.

---

## 🛠️ Environnement de développement

| Outil | Version / détail |
|---|---|
| Node.js | v26.13.0 |
| NativeScript CLI | 9.1.2 |
| Java (JDK) | Eclipse Temurin 21.0.13 |
| Android SDK | API 37, Build-Tools 36.0.0 |
| Émulateur | Medium Phone, API 37 (`emulator-5554`) |
| Éditeur | Visual Studio Code 1.149.0 |

La commande `ns doctor android` confirme que l'environnement Android est correctement configuré (variable `ANDROID_HOME`, `adb`, SDK Android et JDK).

<img src="images/03-environnement.png" alt="Versions des outils et émulateur détecté" width="800">

---

## 🚀 Création du projet

Dans mon répertoire `300154023`, j'ai créé le projet :

```powershell
ns create B300154023
```

Options choisies :

- **Style du projet :** Angular
- **Template :** Hello World

Résultat :

```text
[@nativescript/webpack] Initialized config.
Project B300154023 was successfully created.
```

Ensuite, je me suis déplacé dans le dossier du projet :

```powershell
cd B300154023
```

---

## ▶️ Exécution sur Android

L'émulateur Android a été démarré, puis l'application a été compilée et installée :

```powershell
ns run android
```

> Pour la capture, j'ai ajouté les options `--no-hmr` (sans rechargement à chaud) et `--justlaunch` (la commande se termine après le lancement de l'application).

NativeScript compile le code avec webpack, construit l'application Android avec Gradle, puis l'installe sur l'émulateur :

<img src="images/04-ns-run-android.png" alt="Compilation et installation réussies" width="800">

---

## ✅ Résultat

L'application **Computer Scientists** fonctionne sur l'émulateur.

La page principale affiche une liste de pionniers de l'informatique (Alan Turing, Grace Hopper, Ada Lovelace, Linus Torvalds, etc.). En touchant un nom, la navigation Angular ouvre la page **Details**, avec la nationalité et les principales réalisations de la personne.

| Liste | Détails |
|:---:|:---:|
| <img src="images/01-application-liste.png" alt="Liste des informaticiens" width="300"> | <img src="images/02-application-detail.png" alt="Fiche d'Alan Turing" width="300"> |

---

## ⚠️ Problèmes rencontrés et solutions

### 1. Version de Java incompatible

Le Java fourni avec Android Studio est la version **25**. La compilation Gradle échouait avec :

```text
Unsupported class file major version 69
```

**Solution :** installer le **JDK 21** (Eclipse Temurin) et l'utiliser pour la compilation :

```powershell
winget install --id EclipseAdoptium.Temurin.21.JDK -e --source winget
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-21.0.13.10002-hotspot"
```

### 2. Certificat HTTPS de l'antivirus

Gradle ne pouvait pas télécharger ses dépendances :

```text
javax.net.ssl.SSLHandshakeException: PKIX path building failed
```

L'antivirus **Avast** inspecte les connexions HTTPS et les signe avec son propre certificat racine, que Java ne reconnaît pas.

**Solution :** exporter le certificat racine d'Avast, l'ajouter à une copie du magasin de certificats du JDK avec `keytool`, puis indiquer cette copie à Java :

```powershell
keytool -importcert -trustcacerts -alias avast-web-shield -file avast_root.cer -keystore $HOME\.gradle\cacerts-avast21 -storepass changeit
$env:JAVA_TOOL_OPTIONS = "-Djavax.net.ssl.trustStore=$HOME\.gradle\cacerts-avast21 -Djavax.net.ssl.trustStorePassword=changeit"
```

### 3. Cache Gradle verrouillé

Après l'échec avec Java 25, Gradle affichait :

```text
Could not move temporary workspace ... to immutable location
```

**Solution :** arrêter les processus Gradle, supprimer le cache `~/.gradle/caches/8.14.3/groovy-dsl`, puis relancer `ns run android`.

---

## 🧠 Commandes utilisées

| Commande | Utilité |
|---|---|
| `ns create B300154023` | Créer le projet NativeScript |
| `ns doctor android` | Vérifier l'environnement Android |
| `emulator -list-avds` | Lister les émulateurs disponibles |
| `adb devices` | Vérifier que l'émulateur est détecté |
| `ns run android` | Compiler, installer et lancer l'application |
| `java -version` | Vérifier la version de Java |
| `keytool -importcert` | Ajouter un certificat au magasin de Java |

---

## 📝 Conclusion

Ce laboratoire m'a permis de créer ma première application mobile avec NativeScript et Angular, et de la faire fonctionner sur un émulateur Android. J'ai aussi appris à diagnostiquer de vrais problèmes d'environnement : la compatibilité entre Java et Gradle, les certificats HTTPS interceptés par un antivirus et les caches de compilation. Ces compétences de dépannage me seront utiles dans les prochains laboratoires Angular.

---

**INF1083 — NativeScript | 300154023**
