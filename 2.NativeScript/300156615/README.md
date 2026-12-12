<div align="center">



\# 📱 INF1083 – NativeScript



\*\*Étudiant :\*\* Walid Lahsaien · \*\*Numéro :\*\* 300156615

\*\*Cours :\*\* INF1083 – Développement d'applications · \*\*Session :\*\* Automne 2026



!\[NativeScript](https://img.shields.io/badge/NativeScript-9.1.2-3655FF?style=for-the-badge\&logo=nativescript\&logoColor=white)

!\[Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge\&logo=angular\&logoColor=white)

!\[Android](https://img.shields.io/badge/Android-Emulator-3DDC84?style=for-the-badge\&logo=android\&logoColor=white)

!\[JDK](https://img.shields.io/badge/JDK-21-ED8B00?style=for-the-badge\&logo=openjdk\&logoColor=white)



</div>



\---



\## 1. 🎯 Objectif



Installer l'environnement NativeScript, créer et exécuter une première application mobile avec NativeScript + Angular, puis modifier la liste affichée par l'application.



\---



\## 2. 📋 Présentation du projet



| Élément | Valeur |

|---|---|

| Nom de l'application | B300156615 |

| Framework | NativeScript 9.1.2 avec Angular |

| Modèle | Hello World (Angular) |

| Système | Windows 11 |

| Émulateur | Medium Phone API 37 |

| Node.js / npm / Git | v26.13.0 / 11.20.0 / 2.51.0 |



!\[Versions des outils](images/01-versions.png)



Vérification de l'environnement avec `ns doctor` : aucun problème détecté (ANDROID\_HOME, adb, SDK Android, Java et JDK configurés).



!\[ns doctor](images/02-ns-doctor.png)



\---



\## 3. 📁 Où est le code ?



```text

2.NativeScript/300156615/

├── README.md

├── images/

└── B300156615/                             ← projet NativeScript

&#x20;   ├── package.json

&#x20;   ├── nativescript.config.ts

&#x20;   ├── App\_Resources/

&#x20;   └── src/app/people/

&#x20;       ├── person.service.ts               ← liste modifiée

&#x20;       ├── person.component.html           ← titre modifié

&#x20;       └── person-detail.component.html    ← page de détails en français

```



\---



\## 4. ▶️ Exécuter le code



```cmd

cd 2.NativeScript\\300156615\\B300156615

npm install

ns run android

```



\- `npm install` télécharge les dépendances (`node\_modules` n'est pas dans GitHub).

\- `ns run android` compile le projet et l'installe sur l'émulateur.



\---



\## 5. 🧰 Installation de l'environnement



| Outil | Commande / source | Vérification |

|---|---|---|

| Chocolatey | script officiel (PowerShell administrateur) | `choco --version` |

| Node.js LTS | `choco install nodejs-lts -y` | `node --version` |

| NativeScript CLI | `npm install -g nativescript` | `ns --version` |

| Android Studio | developer.android.com/studio | `adb devices` |

| JDK 21 (Temurin) | `choco install temurin21 -y` | `javac -version` |



Variables d'environnement :



```powershell

\[Environment]::SetEnvironmentVariable("ANDROID\_HOME", "$env:LOCALAPPDATA\\Android\\Sdk", "User")

$p = \[Environment]::GetEnvironmentVariable("Path", "User")

\[Environment]::SetEnvironmentVariable("Path", "$p;$env:LOCALAPPDATA\\Android\\Sdk\\platform-tools", "User")

```



`JAVA\_HOME` pointe vers le JDK 21 :



```text

C:\\Program Files\\Eclipse Adoptium\\jdk-21.0.13.9-hotspot

```



> 💡 Après chaque modification des variables, il faut fermer et rouvrir PowerShell.



\---



\## 6. 🏗️ Création de l'application



```cmd

ns create B300156615

```



J'ai choisi \*\*Angular\*\* et le modèle \*\*Hello World\*\*.



!\[Projet créé](images/08-projet-cree.png)



Démarrage de l'émulateur et vérification avec `adb devices` :



```cmd

%ANDROID\_HOME%\\emulator\\emulator -avd Medium\_Phone\_API\_37.0

adb devices

```



!\[Émulateur](images/04-emulateur.png)

!\[adb devices](images/05-adb-devices.png)



Compilation et exécution :



```cmd

cd B300156615

ns run android

```



\---



\## 7. 🖼️ Test d'exécution (projet MonApp)



Pour valider l'environnement, j'ai aussi créé et exécuté un projet de test avec le modèle TypeScript :



```powershell

ns create MonApp --ts

cd MonApp

ns run android

```



\### Build compilé et émulateur démarré



!\[Build Webpack réussi et émulateur Android sur l'écran d'accueil](images/s1.png)



\### Application en cours d'exécution



!\[Application MonApp avec le bouton TAP et 30 taps left](images/s2.png)



L'application s'est installée correctement mais ne s'est pas lancée seule. Je l'ai démarrée avec :



```powershell

adb shell monkey -p org.nativescript.MonApp -c android.intent.category.LAUNCHER 1

```



\---



\## 8. ✏️ Modifications du code



| Fichier | Modification |

|---|---|

| `src/app/people/person.service.ts` | liste modifiée |

| `src/app/people/person.component.html` | titre modifié |

| `src/app/people/person-detail.component.html` | page de détails en français |



\---



\## 9. 🧩 Difficultés rencontrées



| Problème | Cause | Solution |

|---|---|---|

| `adb` non reconnu | PATH non rafraîchi | Fermer et rouvrir PowerShell |

| Projet créé dans un dossier `\~` | `\~` ne fonctionne pas dans `cmd.exe` | Utiliser PowerShell et `$HOME` |

| `Unsupported class file major version 69` | Gradle utilisait Java 25 | Installer JDK 21 et corriger `JAVA\_HOME` |

| `javac` introuvable | `JAVA\_HOME` pointait vers un chemin inexistant | Utiliser le vrai nom du dossier du JDK |

| `Application ... is not running` | L'app installée ne s'était pas lancée | Commande `adb shell monkey` |



\---



\## 10. 🧠 Ce que j'ai appris



\- NativeScript a besoin de Node.js, du SDK Android et d'un JDK compatible (17 ou 21).

\- `ns doctor` sert à diagnostiquer l'environnement.

\- Les variables d'environnement ne s'appliquent qu'aux nouvelles fenêtres.

\- `ns run android` compile, installe et lance l'application sur l'émulateur.



\---



<div align="center">



\*Rapport rédigé par \*\*300156615\*\* · INF1083 – Collège Boréal\*



</div>

