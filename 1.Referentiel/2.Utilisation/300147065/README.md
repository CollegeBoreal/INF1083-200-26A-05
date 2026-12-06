# 🚀 INF1083 — Utilisation de Git

## 👤 Étudiant

**Nom :** Ahmed Islam Belkacemi  
**Matricule :** 300147065  
**Cours :** INF1083 — Développement d'applications  
**Session :** Automne 2026  

---

## 🎯 Objectif

L'objectif de ce laboratoire est d'apprendre à utiliser Git pour gérer les différentes versions d'un projet de développement.

Pendant cet exercice, j'ai pratiqué les opérations suivantes :

- Créer un projet et initialiser un dépôt Git.
- Ajouter des fichiers à la zone de préparation.
- Créer et consulter des commits.
- Modifier des fichiers et examiner les différences.
- Créer et utiliser une branche.
- Fusionner une branche dans la branche principale.
- Vérifier l'état final du dépôt.

---

## 📁 Structure du travail

```text
300147065/
├── README.md
├── images/
│   ├── 01-git-init-status.png
│   ├── 02-premiers-commits.png
│   ├── 03-creation-branche.png
│   ├── 04-merge-branche.png
│   └── 05-git-status-final.png
└── MonProjet/
    ├── .git/
    └── README.md
```

---

## 1️⃣ Création du projet

J'ai créé un répertoire nommé `MonProjet`.

Ensuite, j'ai créé un fichier `README.md` contenant :

```text
# Mon premier projet
```

Ce projet a servi à pratiquer les principales commandes Git.

---

## 2️⃣ Initialisation du dépôt Git

J'ai initialisé un dépôt local avec :

```powershell
git init
```

Puis j'ai vérifié son état :

```powershell
git status
```

Le dépôt a été créé sur la branche `master`.

Le fichier `README.md` apparaissait comme **Untracked**, ce qui signifie qu'il n'était pas encore suivi par Git.

### 📸 Initialisation du dépôt

<img src="images/01-git-init-status.png" alt="Initialisation Git et status" width="700">

---

## 3️⃣ Premier commit

J'ai ajouté le fichier `README.md` à la zone de préparation :

```powershell
git add README.md
```

Puis j'ai créé mon premier commit :

```powershell
git commit -m "Premier commit"
```

J'ai ensuite consulté l'historique :

```powershell
git log --oneline
```

Premier commit obtenu :

```text
d79b8d9 Premier commit
```

---

## 4️⃣ Modification du projet

J'ai ajouté une nouvelle ligne au fichier `README.md` :

```powershell
"Bienvenue dans INF1083" | Add-Content README.md -Encoding UTF8
```

J'ai vérifié les changements avec :

```powershell
git status
git diff
```

La commande `git diff` a permis de voir la ligne ajoutée au fichier.

---

## 5️⃣ Deuxième commit

Après vérification, j'ai ajouté de nouveau le fichier à la zone de préparation :

```powershell
git add README.md
```

Puis j'ai enregistré les modifications :

```powershell
git commit -m "Ajout de la description du projet"
```

L'historique contenait alors deux commits :

```text
1bcdfE6 Ajout de la description du projet
d79b8d9 Premier commit
```

### 📸 Historique des premiers commits

<img src="images/02-premiers-commits.png" alt="Historique des premiers commits" width="700">

---

## 6️⃣ Création d'une branche

J'ai créé une branche appelée `fonctionnalite-login` :

```powershell
git checkout -b fonctionnalite-login
```

Puis j'ai affiché les branches :

```powershell
git branch
```

Résultat :

```text
* fonctionnalite-login
  master
```

L'astérisque indique la branche active.

### 📸 Création de la branche

<img src="images/03-creation-branche.png" alt="Création de la branche fonctionnalite-login" width="700">

---

## 7️⃣ Travail dans la branche

Dans la branche `fonctionnalite-login`, j'ai ajouté une nouvelle ligne :

```powershell
"Fonctionnalité de connexion ajoutée" | Add-Content README.md -Encoding UTF8
```

Puis j'ai enregistré cette modification :

```powershell
git add README.md
git commit -m "Ajout de la fonctionnalité login"
```

Le commit obtenu était :

```text
9a8d097 Ajout de la fonctionnalité login
```

---

## 8️⃣ Fusion de la branche

Je suis retourné sur la branche principale :

```powershell
git checkout master
```

Puis j'ai fusionné la branche :

```powershell
git merge fonctionnalite-login
```

Git a effectué une fusion de type **Fast-forward**.

L'historique final contenait trois commits :

```text
9a8d097 Ajout de la fonctionnalité login
1bcdfE6 Ajout de la description du projet
d79b8d9 Premier commit
```

### 📸 Fusion de la branche

<img src="images/04-merge-branche.png" alt="Fusion de la branche fonctionnalite-login" width="700">

---

## 9️⃣ Vérification finale

J'ai vérifié l'état du dépôt avec :

```powershell
git status
```

Résultat :

```text
On branch master
nothing to commit, working tree clean
```

J'ai également vérifié les branches :

```powershell
git branch
```

Résultat :

```text
  fonctionnalite-login
* master
```

Cela confirme que :

- la branche `master` est active ;
- la branche `fonctionnalite-login` existe ;
- la fusion a été effectuée ;
- tous les changements ont été enregistrés ;
- le dépôt est propre.

### 📸 Vérification finale

<img src="images/05-git-status-final.png" alt="État final du dépôt Git" width="700">

---

## 🧠 Commandes Git utilisées

| Commande | Utilité |
|---|---|
| `git init` | Initialiser un dépôt Git |
| `git status` | Vérifier l'état du dépôt |
| `git add` | Ajouter les fichiers à la zone de préparation |
| `git commit -m "message"` | Créer un commit |
| `git log --oneline` | Afficher l'historique compact |
| `git diff` | Afficher les modifications |
| `git branch` | Afficher les branches |
| `git checkout -b nom` | Créer une nouvelle branche |
| `git checkout master` | Revenir sur la branche principale |
| `git merge nom` | Fusionner une branche |

---

## ✅ Résultat

À la fin de ce laboratoire :

- un dépôt Git local a été créé ;
- plusieurs versions du projet ont été enregistrées ;
- les modifications ont été vérifiées avec `git diff` ;
- une branche indépendante a été créée ;
- une fonctionnalité a été ajoutée dans cette branche ;
- la branche a été fusionnée dans `master` ;
- l'état final du dépôt est propre.

---

## 📝 Conclusion

Ce laboratoire m'a permis de comprendre le fonctionnement de Git et le principe du suivi des différentes versions d'un projet.

J'ai appris à initialiser un dépôt, enregistrer des changements avec des commits, consulter l'historique, travailler avec une branche et fusionner cette branche dans la branche principale.

---

**🚀 INF1083 — Utilisation de Git | 300147065**