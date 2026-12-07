# Météo Boréal — Projet mobile INF1083
**Yanis Nai Idir — 300157374**

Météo Boréal affiche les conditions actuelles et les températures prévues à Toronto, Montréal ou Béjaïa. Le choix de ville est conservé sur l’appareil.

| Page | Fonction |
|---|---|
| Aujourd’hui | Température, humidité, vent et bouton d’actualisation |
| Prévisions | Minimum et maximum sur cinq jours |
| Villes | Choix de la ville pour les deux autres onglets |

Le projet utilise le modèle `@nativescript/template-blank-ng`, Angular, le composant natif `TabView` et RxJS. Il ne nécessite aucun plug-in tiers supplémentaire. Le client HTTP interroge l’API Open-Meteo (`/v1/forecast`), et NativeScript `ApplicationSettings` conserve la ville sélectionnée.

Depuis ce dossier :

```powershell
cd meteo-boreal
npm install
ns run android
```

Pour vérifier, ouvrir Aujourd’hui, consulter les cinq jours dans Prévisions, puis choisir une autre ville. Une connexion réseau est nécessaire pour actualiser les données.

## Vérification de la compilation Android

L’APK Android de débogage a été généré. Sa signature et son identifiant ont été vérifiés avec les outils du SDK Android. Le relevé ci-dessous reprend ces résultats. L’exécution sur un appareil Android reste à vérifier.

![Relevé de vérification de l’APK](images/verification-apk.png)

[Consulter le relevé en texte](images/verification-apk.txt)

## Aperçu de l’interface

La maquette présente les écrans attendus. Le relevé ci-dessus documente la compilation.

![Maquette des écrans attendus](images/maquette.png)
