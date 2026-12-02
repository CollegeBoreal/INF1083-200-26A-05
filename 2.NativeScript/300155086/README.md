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

La première étape consistait à vérifier l'installation de la CLI NativeScript, qui permet de créer, exécuter et gérer des applications mobiles multiplateformes.

## Commande utilisée

```powershell
ns --version
```

### Figure 1 – Vérification de l'installation de NativeScript

![Figure 1](images/01-ns-version.png)

*La commande `ns --version` confirme que NativeScript est correctement installé sur le système.*

---

# 2. Installation du JDK

Le Java Development Kit est requis pour la compilation des applications Android. Le JDK Eclipse Adoptium version 21 a été installé puis validé.

## Commande utilisée

```powershell
javac --version
```

### Figure 2 – Validation de l'installation du JDK

![Figure 2](images/02-jdk-version.png)

*Le compilateur Java est correctement détecté par le système.*

---

# 3. Configuration de JAVA_HOME

Après l'installation du JDK, la variable d'environnement JAVA_HOME a été configurée afin de permettre aux outils Android de localiser l'environnement Java.

### Figure 3 – Validation de JAVA_HOME

![Figure 3](images/03-java-home.png)

*JAVA_HOME pointe correctement vers le répertoire du JDK installé.*

---

# 4. Installation d'Android Studio

Android Studio a été installé afin d'obtenir le SDK Android, les outils de développement ainsi que le gestionnaire d'émulateurs.

### Figure 4 – Installation d'Android Studio
 Studio a été installé avec succès.*

---

# 5. Vérification du SDK Android

Une validation du SDK Android a été effectuée afin de s'assurer que tous les composants requis étaient présents.

### Figure 5 – Validation du SDK Android

images/05-sdk-validation.png

*Le SDK Android est correctement détecté par le système.*

---

# 6. Configuration de ANDROID_HOME

La variable d'environnement ANDROID_HOME a été configurée afin que NativeScript puisse accéder automatiquement aux outils Android.

## Commande utilisée

```powershell
echo $env:ANDROID_HOME
```

### Figure 6 – Validation de ANDROID_HOME

images/06-android-home.png

*La variable ANDROID_HOME pointe correctement vers le SDK Android.*

---

# 7. Vérification de l'environnement NativeScript

Afin de s'assurer que l'ensemble de l'environnement était prêt au développement mobile, l'outil de diagnostic intégré à NativeScript a été exécuté.

## Commande utilisée

```powershell
ns doctor
```

### Figure 7 – Diagnostic complet de l'environnement

images/07-ns-doctor.png

*Aucune anomalie critique n'a été détectée lors de la vérification de l'environnement.*

---

# 8. Création du projet NativeScript

Le projet a été créé à l'aide de la commande suivante :

```powershell
ns create B300155086
```

Lors de l'assistant de création, les options **Angular** et **Hello World** ont été sélectionnées.

### Figure 8 – Sélection du type de projet

images/08-create-project.png

*Le modèle Angular et le modèle Hello World ont été choisis.*

---

# 9. Génération du projet

Après la sélection des options, NativeScript a généré automatiquement la structure du projet.

### Figure 9 – Création réussie du projet

images/09-project-generated.png

*Le projet B300155086 a été créé avec succès.*

---

# 10. Création de l'émulateur Android

Un appareil virtuel Android a été créé afin de reproduire un environnement mobile réel sans utiliser un téléphone physique.

### Figure 10 – Émulateur Android opérationnel

images/10-emulator.png

*L'émulateur Android est prêt à recevoir l'application NativeScript.*

---

# 11. Vérification de la connexion ADB

Avant le déploiement, une validation de la connexion entre l'ordinateur et l'émulateur a été réalisée.

## Commande utilisée

```powershell
adb devices
```

### Figure 11 – Détection de l'émulateur par ADB

images/11-adb-devices.png

*L'émulateur apparaît correctement dans la liste des périphériques détectés.*

---

# 12. Déploiement de l'application

La dernière étape consistait à compiler et exécuter l'application Angular dans l'émulateur Android.

## Commande utilisée

```powershell
ns run android
```

### Figure 12 – Application NativeScript en exécution

images/12-run-android.png

*L'application Angular a été compilée, installée et exécutée avec succès sur l'émulateur Android.*

---

# Conclusion

Cette activité a permis d'installer et de configurer l'ensemble des outils nécessaires au développement mobile avec NativeScript. Après l'installation de NativeScript, du JDK, d'Android Studio et du SDK Android, l'environnement a été validé grâce à l'outil `ns doctor`. Finalement, une application Angular a été créée, déployée et exécutée avec succès dans un émulateur Android.

---

# Références

1. https://nativescript.org/

2. https://docs.nativescript.org/

3. https://developer.android.com/studio

4. https://adoptium.net/

5. https://roadmap.sh/frontend