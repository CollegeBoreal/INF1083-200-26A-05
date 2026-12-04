# 🌍 Atlas des capitales

- **Cours** · INF1083 — Développement d’applications
- **Numéro étudiant** · 300157330
- **Projet** · `b300157330`

## Présentation

Atlas des capitales est une application Android développée avec NativeScript, Angular et RxJS. Dans l’onglet **Search**, je peux saisir le nom d’une capitale et toucher **🔎 Rechercher** pour afficher le pays correspondant.

Le champ utilise `ngModel` et le service interroge l’API publique du cours avec `HttpClient`. `switchMap` permet de garder le résultat de la recherche la plus récente. L’application affiche aussi un message pendant le chargement, quand aucun pays ne correspond ou quand la requête échoue.

J’ai personnalisé l’écran avec un thème bleu nuit et turquoise, des emojis et un fondu de 300 ms à l’apparition du panneau de recherche.

## Lancer l’application sur Android

Avec l’environnement Android configuré et l’émulateur démarré, ouvre PowerShell dans le dossier `b300157330` et lance :

```powershell
npm.cmd install
ns.cmd run android
```

## Capture d’écran

La recherche **Ottawa** a été testée dans l’émulateur et a affiché **Canada — Ottawa**.

![Résultat de la recherche Ottawa dans Atlas des capitales](images/recherche-ottawa.png)