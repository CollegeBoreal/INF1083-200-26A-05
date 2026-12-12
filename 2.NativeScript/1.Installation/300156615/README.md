<div align="center">



\# 📱 Rapport – Installation de NativeScript



\*\*INF1083 – Développement d'applications · Automne 2026\*\*



| 🆔 Identifiant | 💻 Système | 🏫 Collège |

|:---:|:---:|:---:|

| \*\*300156615\*\* | Windows 11 · PowerShell | Boréal |



</div>



\---



\## 🎯 Objectif



Installer l'environnement NativeScript, le vérifier avec `ns doctor`, créer une première application et l'exécuter sur un émulateur Android.



\---



\## 🧰 1. Outils installés



| Outil | Commande / source | Vérification |

|---|---|---|

| Chocolatey | script officiel (PowerShell administrateur) | `choco --version` |

| Node.js LTS | `choco install nodejs-lts -y` | `node --version` · `npm --version` |

| NativeScript CLI | `npm install -g nativescript` | `ns --version` |

| Android Studio | developer.android.com/studio | `adb devices` |

| JDK 21 (Temurin) | `choco install temurin21 -y` | `javac -version` |



\---



\## ⚙️ 2. Variables d'environnement



```powershell

\[Environment]::SetEnvironmentVariable("ANDROID\_HOME", "$env:LOCALAPPDATA\\Android\\Sdk", "User")

$p = \[Environment]::GetEnvironmentVariable("Path", "User")

\[Environment]::SetEnvironmentVariable("Path", "$p;$env:LOCALAPPDATA\\Android\\Sdk\\platform-tools", "User")

```



`JAVA\_HOME` pointe vers le JDK 21 :



```text

C:\\Program Files\\Eclipse Adoptium\\jdk-21.0.13.9-hotspot

```



> 💡 Après chaque modification, il faut fermer et rouvrir PowerShell.



\---



\## 🩺 3. Vérification de l'environnement



```powershell

adb devices

ns doctor

```



Résultat de `ns doctor` : \*\*No issues were detected\*\*.



\---



\## 🚀 4. Création et exécution de l'application



```powershell

cd $HOME\\Developer

ns create MonApp --ts

cd MonApp

ns run android

```



Lancement manuel de l'application installée :



```powershell

adb shell monkey -p org.nativescript.MonApp -c android.intent.category.LAUNCHER 1

```



\---



\## 🖼️ 5. Captures d'écran



\### s1 – Build compilé, émulateur démarré



!\[Build Webpack réussi et émulateur Android](images/s1.png)



\### s2 – Application MonApp en cours d'exécution



!\[Application MonApp avec le bouton TAP](images/s2.png)



\---



\## 🧩 6. Difficultés rencontrées et solutions



| Problème | Cause | Solution |

|---|---|---|

| `adb` non reconnu | PATH non rafraîchi | Fermer et rouvrir PowerShell |

| Projet créé dans un dossier `\~` | `\~` ne fonctionne pas dans `cmd.exe` | Utiliser PowerShell et `$HOME` |

| `Unsupported class file major version 69` | Gradle utilisait Java 25 | Installer JDK 21 et corriger `JAVA\_HOME` |

| `javac` introuvable | `JAVA\_HOME` pointait vers un chemin inexistant | Utiliser le vrai nom du dossier du JDK |

| `Application ... is not running` | L'app installée ne s'était pas lancée | Commande `adb shell monkey` |



\---



\## 🧠 7. Ce que j'ai appris



\- NativeScript a besoin de Node.js, du SDK Android et d'un JDK compatible (17 ou 21).

\- `ns doctor` sert à diagnostiquer l'environnement.

\- Les variables d'environnement ne s'appliquent qu'aux nouvelles fenêtres.

\- `ns run android` compile, installe et lance l'application sur l'émulateur.



\---



<div align="center">



\*Rapport rédigé par \*\*300156615\*\* · INF1083 – Collège Boréal\*



</div>

