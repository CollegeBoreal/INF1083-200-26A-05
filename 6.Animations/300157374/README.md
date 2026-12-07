# Labo 6 — Animations NativeScript
**Yanis Nai Idir — 300157374**

Le projet utilise le modèle `@nativescript/template-drawer-navigation-ng` et le plug-in `nativescript-ui-sidedrawer`. Le menu latéral permet de passer de Home à Browse.

- **Home** applique des images clés SCSS au bouton. La couleur passe du rouge au vert en deux secondes et reste verte.
- **Browse** anime le logo NativeScript. Une pression sur Animate déclenche la disparition et la réapparition, le déplacement, le changement d’échelle et une rotation. Chaque effet attend la fin du précédent.

Depuis ce dossier :

```powershell
cd b300157374
npm install
ns run android
```

Pour vérifier, observer la transition sur Home. Ouvrir ensuite Browse, appuyer sur Animate et vérifier que le logo revient à son état initial.

## Vérification de la compilation Android

L’APK Android de débogage a été généré. Sa signature et son identifiant ont été vérifiés avec les outils du SDK Android. Le relevé ci-dessous reprend ces résultats. L’exécution sur un appareil Android reste à vérifier.

![Relevé de vérification de l’APK](images/verification-apk.png)

[Consulter le relevé en texte](images/verification-apk.txt)

## Aperçu de l’interface

La maquette présente les écrans attendus. Le relevé ci-dessus documente la compilation.

![Maquette des écrans attendus](images/maquette.png)
