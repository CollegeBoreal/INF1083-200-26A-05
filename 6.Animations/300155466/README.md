# Laboratoire 6 – Animations NativeScript Angular

**Étudiante :** Hana Rekhila  
**Matricule :** 300155466  
**Cours :** INF1083 – Développement d'applications

## 1. Objectif

Découvrir les animations dans une application mobile NativeScript Angular.

## 2. Création du projet

```powershell
ns.cmd create animations300155466 --template @nativescript/template-drawer-navigation-ng
cd animations300155466
```

## 3. Animation déclarative CSS

Dans la page Home, j'ai ajouté un bouton Animation CSS.

J'ai modifié les fichiers suivants :

- src/app/home/home.component.html
- src/app.android.scss

L'animation utilise les keyframes pour changer progressivement la couleur du bouton du bleu au violet, puis revenir au bleu.

La durée totale du cycle est de 4 secondes.

## 4. Exécution sur Android

```powershell
ns.cmd run android
```

Après avoir rencontré un problème avec l'émulateur, j'ai redémarré Android et lancé directement l'application.

## 5. Résultat

L'application affiche mon nom, mon matricule et le bouton Animation CSS.

![Animation CSS](images/animation-css-1.png)

## 6. Animation impérative TypeScript

Cette partie reste à réaliser et à tester.

## 7. Conclusion

J'ai créé une application NativeScript Angular et mis en place une animation déclarative CSS sur la page Home.
