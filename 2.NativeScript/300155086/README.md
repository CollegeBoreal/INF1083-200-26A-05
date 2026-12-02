# 📱 Installation et déploiement d'une application NativeScript sous Android

**Étudiant :** Tarek Akli

**Numéro étudiant :** 300155086

**Cours :** INF1083-200-26A-05

**Date :** 1 décembre 2026

---

# Introduction

Dans le cadre de cette activité, un environnement complet de développement mobile a été mis en place à l'aide du framework NativeScript. L'objectif était d'installer les outils nécessaires au développement Android, de configurer l'environnement de travail et de créer une première application Angular. Une fois la configuration terminée, l'application a été déployée et exécutée avec succès dans un émulateur Android.

---

# Objectifs

- Installer NativeScript
- Installer le Java Development Kit (JDK)
- Installer Android Studio
- Configurer les variables d'environnement JAVA_HOME et ANDROID_HOME
- Vérifier la configuration avec l'outil `ns doctor`
- Créer une application Angular Hello World
- Déployer l'application sur un émulateur Android

---

# Table des matières

1. Installation de NativeScript
2. Installation du JDK
3. Configuration de JAVA_HOME
4. Installation d'Android Studio
5. Vérification du SDK Android
6. Configuration de ANDROID_HOME
7. Vérification de l'environnement
8. Création du projet NativeScript
9. Génération du projet
10. Création de l'émulateur Android
11. Vérification de la connexion ADB
12. Déploiement de l'application
13. Conclusion

---

# 1. Installation de NativeScript

La première étape consistait à vérifier l'installation de la CLI NativeScript.

## Commande utilisée

```powershell
ns --version
```

### Figure 1 – Vérification de l'installation de NativeScript

<p align="center">
  <img src="images/01-ns-version.png" width="900">
</p>

*La commande `ns --version` confirme que NativeScript est correctement installé.*

---

# 2. Installation du JDK

Le Java Development Kit est requis pour la compilation des applications Android.

## Commande utilisée

```powershell
javac --version
```

### Figure 2 – Validation de l'installation du JDK

<p align="center">
  <img src="images/02-jdk.png" width="900">
</p>

*Le compilateur Java est correctement détecté par le système.*

---

# 3. Configuration de JAVA_HOME

Après l'installation du JDK, la variable d'environnement JAVA_HOME a été configurée.

### Figure 3 – Validation de JAVA_HOME

<p align="center">
  <img src="images/03-java-home.png" width="900">
</p>

*JAVA_HOME pointe correctement vers le répertoire du JDK installé.*

---

# 4. Installation d'Android Studio

Android Studio a été installé afin d'obtenir le SDK Android et les outils nécessaires.

### Figure 4 – Installation d'Android Studio

<p align="center">
  <img src="images/04-android-studio.png" width="900">
</p>

*Android Studio est installé avec succès.*

---

# 5. Vérification du SDK Android

Une validation du SDK Android a été effectuée.

### Figure 5 – Vérification du SDK Android

<p align="center">
  <img src="images/05-SDK.png" width="900">
</p>

*Le SDK Android est correctement détecté.*

---

# 6. Configuration de ANDROID_HOME

La variable d'environnement ANDROID_HOME a été configurée afin de permettre à NativeScript d'accéder au SDK Android.

## Commande utilisée

```powershell
echo $env:ANDROID_HOME
```

### Figure 6 – Validation de ANDROID_HOME

<p align="center">
  <img src="images/06-android-home.png" width="900">
</p>

*La variable ANDROID_HOME est correctement configurée.*

---

# 7. Vérification de l'environnement NativeScript

L'outil de diagnostic de NativeScript a été exécuté afin de vérifier la configuration complète.

## Commande utilisée

```powershell
ns doctor
```

### Figure 7 – Diagnostic complet de l'environnement

<p align="center">
  <img src="images/07-ns-doctor.png" width="900">
</p>

*L'environnement est prêt pour le développement mobile.*

---

# 8. Création du projet NativeScript

Le projet Angular a été créé à partir du modèle Hello World.

## Commande utilisée

```powershell
ns create B300155086
```

### Figure 8 – Création du projet

<p align="center">
  <img src="images/08-ns-create-choix.png" width="900">
</p>

*Le modèle Angular et le gabarit Hello World ont été sélectionnés.*

---

# 9. Génération du projet

NativeScript génère automatiquement la structure du projet.

### Figure 9 – Génération du projet

<p align="center">
  <img src="images/09-ns-create-succes.png" width="900">
</p>

*Le projet a été généré avec succès.*

---

# 10. Création de l'émulateur Android

Un appareil virtuel Android a été créé afin d'exécuter l'application.

### Figure 10 – Émulateur Android opérationnel

<p align="center">
  <img src="images/10-emulator.png" width="900">
</p>

*L'émulateur Android est prêt à être utilisé.*

---

# 11. Vérification de la connexion ADB

La connexion entre le système et l'émulateur Android a été vérifiée.

## Commande utilisée

```powershell
adb devices
```

### Figure 11 – Détection de l'émulateur

<p align="center">
  <img src="images/11-adb-devices.png" width="900">
</p>

*L'émulateur est détecté correctement par ADB.*

---

# 12. Déploiement de l'application

L'application Angular a été compilée et exécutée dans l'émulateur Android.

## Commande utilisée

```powershell
ns run android
```

### Figure 12 – Application en exécution

<p align="center">
  <img src="images/12-premier-lancement.png" width="900">
</p>

*L'application Angular fonctionne correctement dans l'émulateur Android.*

---

# Conclusion

Cette activité a permis d'installer et de configurer l'ensemble des outils requis pour le développement mobile avec NativeScript. Après l'installation de NativeScript, du JDK, d'Android Studio et du SDK Android, l'environnement a été validé avec succès. Finalement, une application Angular a été créée, compilée et exécutée dans un émulateur Android.

---

# Références

1. https://nativescript.org/

2. https://docs.nativescript.org/

3. https://developer.android.com/studio

4. https://adoptium.net/

5. https://roadmap.sh/frontend