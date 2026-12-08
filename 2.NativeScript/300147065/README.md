# 📱 NativeScript — INF1083

**Étudiant :** Ahmed Islam Belkacemi  
**Matricule :** 300147065  
**Programme :** TSIQ — Techniques des systèmes informatiques  
**Cours :** INF1083 — Développement d'applications  

---

## 🎯 Objectif

L'objectif de ce laboratoire est de créer, configurer et exécuter une application **NativeScript avec Angular** sur un émulateur Android.

Le projet réalisé est :

```text
B300147065
```

---

## 🏗️ Création du projet

Dans mon répertoire étudiant `300147065`, j'ai créé le projet avec la commande :

```powershell
ns create B300147065
```

Lors de la création, j'ai sélectionné :

- **Style du projet :** Angular
- **Template :** Hello World

Le projet a été créé dans :

```text
2.NativeScript/300147065/B300147065
```

Je me suis ensuite déplacé dans le projet avec :

```powershell
cd B300147065
```

---

## 🛠️ Environnement de développement

Pour réaliser ce laboratoire, j'ai utilisé :

- Node.js et npm
- NativeScript CLI
- Java JDK 21
- Android SDK
- Android Studio
- Émulateur Google Pixel 4
- Visual Studio Code
- Angular

NativeScript permet de développer des applications mobiles natives en utilisant notamment Angular et TypeScript.

---

## 📱 Émulateur Android

Pour tester l'application, j'ai utilisé un émulateur **Google Pixel 4**.

L'émulateur a été détecté par NativeScript sous l'identifiant :

```text
emulator-5554
```

---

## 🚀 Compilation et exécution

L'application a été exécutée avec la commande :

```powershell
ns run android
```

NativeScript a ensuite préparé le projet, compilé l'application et l'a installée sur l'émulateur Android.

Les messages suivants ont confirmé le bon fonctionnement :

```text
webpack compiled successfully
Project successfully prepared (android)
Successfully installed on device with identifier 'emulator-5554'
Successfully synced application
Angular is running in development mode
```

---

## ✅ Résultat final

L'application fonctionne correctement sur l'émulateur Pixel 4.

La page principale affiche une liste de scientifiques et personnalités importantes de l'informatique, notamment :

- Alan Turing
- Grace Hopper
- Donald Knuth
- Ada Lovelace
- John von Neumann
- Tim Berners-Lee
- Edsger Dijkstra
- Linus Torvalds
- Dennis Ritchie

La navigation vers la page de détails fonctionne également. La capture suivante montre la fiche d'**Alan Turing** ainsi que la compilation et l'installation réussies dans PowerShell.

<p align="center">
  <img src="./images/01-nativescript-app-running.png" width="900">
</p>

<p align="center">
  <em>Figure 1 — Application NativeScript Angular exécutée sur l'émulateur Pixel 4.</em>
</p>

---

## ⚠️ Problème rencontré et solution

Pendant le laboratoire, la compilation Android a rencontré un problème lié à la version de Java.

Android Studio utilisait initialement :

```text
Java 25
```

La compilation Gradle retournait notamment l'erreur :

```text
Unsupported class file major version 69
```

Pour résoudre le problème, j'ai installé et utilisé **Temurin JDK 21**.

La vérification avec :

```powershell
java -version
```

a confirmé l'utilisation de :

```text
openjdk version "21.0.13.1"
```

Après la configuration de Java 21, la compilation NativeScript s'est terminée correctement et l'application a pu être installée sur l'émulateur.

Cette étape m'a permis de comprendre l'importance de la compatibilité entre **Java, Gradle, NativeScript et l'environnement Android**.

---

## 📋 Résumé des étapes réalisées

Le projet **B300147065** a été :

- ✅ créé avec `ns create B300147065`
- ✅ configuré avec Angular
- ✅ créé avec le template Hello World
- ✅ préparé pour Android
- ✅ exécuté avec `ns run android`
- ✅ compilé avec Java JDK 21
- ✅ installé sur l'émulateur Pixel 4
- ✅ synchronisé avec l'émulateur Android
- ✅ testé avec succès
- ✅ vérifié par navigation vers la page de détails

---

## 📝 Conclusion

Ce laboratoire m'a permis de créer et d'exécuter une application **NativeScript avec Angular** sur Android.

J'ai appris à créer un projet NativeScript, utiliser un émulateur Android, compiler et installer une application avec `ns run android`, ainsi qu'à résoudre un problème de compatibilité entre Java et Gradle.

L'application **B300147065** fonctionne maintenant correctement sur l'émulateur Google Pixel 4.

---

<p align="center">
  <b>📱 INF1083 — NativeScript | 300147065</b>
</p>