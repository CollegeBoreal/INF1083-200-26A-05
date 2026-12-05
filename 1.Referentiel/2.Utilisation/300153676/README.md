# Utilisation de Git · MonProjet

Lyes Medjahed · INF1083 · 300153676

J’ai initialisé le dépôt sur `main`, ajouté le README, puis vérifié avec `git diff` l’ajout de la ligne « Bienvenue dans INF1083. ». Sur la branche `fonctionnalite-login`, j’ai ajouté `login.txt`, puis fusionné cette branche dans `main`.

## Historique obtenu avec git log --graph --oneline

```text
*   243e1c5 Fusionner fonctionnalite-login dans main
|\
| * e2ad311 Ajouter le fichier de la branche de connexion
|/
* 1f017ad Ajouter la description du projet
* 9e66291 Premier commit
```

Après la fusion, `git status --short --branch` affiche uniquement `## main`. Les fichiers du projet sont enregistrés dans Git.


[Dépôt public MonProjet](https://github.com/lyes-ik/MonProjet)
