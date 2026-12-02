📱 Installation et déploiement d'une application NativeScript sous Android
Étudiant : Tarek Akli

Numéro étudiant : 300155086

Cours : INF1083-200-26A-05

Date : 1 décembre 2026

Introduction
Dans le cadre de cette activité, un environnement complet de développement mobile a été mis en place à l'aide du framework NativeScript. L'objectif était d'installer les outils nécessaires au développement Android, de configurer l'environnement de travail et de créer une première application Angular. Une fois la configuration terminée, l'application a été déployée et exécutée avec succès dans un émulateur Android.

Objectifs
Installer NativeScript;
Installer le Java Development Kit (JDK);
Installer Android Studio;
Configurer les variables d'environnement JAVA_HOME et ANDROID_HOME;
Vérifier la configuration avec l'outil ns doctor;
Créer une application Angular Hello World;
Déployer l'application sur un émulateur Android.
Table des matières
Installation de NativeScript
Installation du JDK
Configuration de JAVA_HOME
Installation d'Android Studio
Vérification du SDK Android
Configuration de ANDROID_HOME
Vérification de l'environnement
Création du projet NativeScript
Génération du projet
Création de l'émulateur Android
Vérification de la connexion ADB
Déploiement de l'application
Conclusion
1. Installation de NativeScript
La première étape consistait à vérifier l'installation de la CLI NativeScript, qui permet de créer, exécuter et gérer des applications mobiles multiplateformes.

Commande utilisée
ns --version
Figure 1 – Vérification de l'installation de NativeScript


La commande ns --version confirme que NativeScript est correctement installé sur le système.

2. Installation du JDK
Le Java Development Kit est requis pour la compilation des applications Android. Le JDK Eclipse Adoptium version 21 a été installé puis validé.

Commande utilisée
javac --version
Figure 2 – Validation de l'installation du JDK


Le compilateur Java est correctement détecté par le système.

3. Configuration de JAVA_HOME
Après l'installation du JDK, la variable d'environnement JAVA_HOME a été configurée afin de permettre aux outils Android de localiser l'environnement Java.

Figure 3 – Validation de JAVA_HOME


JAVA_HOME pointe correctement vers le répertoire du JDK installé.

4. Installation d'Android Studio
Android Studio a été installé afin d'obtenir le SDK Android, les outils de développement ainsi que le gestionnaire d'émulateurs.

Figure 4 – Installation d'Android Studio


L'installation d'Android Studio a été réalisée avec succès.

5. Vérification du SDK Android
Une validation du SDK Android a été effectuée afin de s'assurer que tous les composants requis étaient présents.

Figure 5 – Validation du SDK Android


La présence du SDK Android est confirmée par le système.

6. Configuration de ANDROID_HOME
La variable d'environnement ANDROID_HOME a été configurée afin que NativeScript puisse accéder automatiquement aux outils Android.

Commande utilisée
$env:ANDROID_HOME
Figure 6 – Validation de ANDROID_HOME


La variable ANDROID_HOME pointe correctement vers le SDK Android.

7. Vérification de l'environnement NativeScript
Afin de s'assurer que l'ensemble de l'environnement était prêt au développement mobile, l'outil de diagnostic intégré à NativeScript a été exécuté.

Commande utilisée
ns doctor
Figure 7 – Diagnostic complet de l'environnement


Aucune anomalie critique n'a été détectée lors de la vérification de l'environnement.

8. Création du projet NativeScript
Le projet a été créé à l'aide de la commande suivante :

Commande utilisée
ns create B300155086
Lors de l'assistant de création, les options Angular et Hello World ont été sélectionnées.

Figure 8 – Sélection du type de projet


Le modèle Angular et le gabarit Hello World ont été choisis.

9. Génération du projet
Après la sélection des options, NativeScript a généré automatiquement la structure du projet.

Figure 9 – Création réussie du projet


Le projet B300155086 a été créé avec succès.

10. Création de l'émulateur Android
Un appareil virtuel Android a été créé afin de reproduire un environnement mobile réel sans utiliser un téléphone physique.

Figure 10 – Émulateur Android opérationnel


L'émulateur Android est prêt à recevoir l'application NativeScript.

11. Vérification de la connexion ADB
Avant le déploiement, une validation de la connexion entre l'ordinateur et l'émulateur a été réalisée.

Commande utilisée
adb devices
Figure 11 – Détection de l'émulateur par ADB


L'émulateur apparaît correctement dans la liste des périphériques détectés.

12. Déploiement de l'application
La dernière étape consistait à compiler et exécuter l'application Angular dans l'émulateur Android.

Commande utilisée
ns run android
Figure 12 – Application NativeScript en exécution


L'application Angular a été compilée, installée et exécutée avec succès sur l'émulateur Android.

Conclusion
Cette activité a permis d'installer et de configurer l'ensemble des outils nécessaires au développement mobile avec NativeScript. Après l'installation de NativeScript, du JDK, d'Android Studio et du SDK Android, l'environnement a été validé grâce à l'outil ns doctor. Finalement, une application Angular a été créée, déployée et exécutée avec succès dans un émulateur Android. Les résultats obtenus démontrent que l'environnement est fonctionnel et prêt pour le développement d'applications mobiles plus avancées.

Références
NativeScript : https://nativescript.org/
Documentation NativeScript : https://docs.nativescript.org/

Android Studio : https://developer.android.com/studio

Eclipse Adoptium : https://adoptium.net/

Frontend Developer Roadmap : https://roadmap.sh/frontend