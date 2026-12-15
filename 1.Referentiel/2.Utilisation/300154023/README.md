# 🚀 INF1083 — Utilisation de Git

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Cours :** INF1083 — Développement d'applications  
**Session :** Automne 2026  

📦 **Dépôt du projet :** [github.com/Silaje123/MonProjet](https://github.com/Silaje123/MonProjet)

---

## 🎯 Objectif

Utiliser Git pour gérer les versions d'un projet :

- initialiser un dépôt local;
- préparer et valider des fichiers (commits);
- examiner les modifications;
- créer une branche et y développer une fonctionnalité;
- fusionner la branche dans la branche principale;
- publier le projet sur GitHub.

---

## 📁 Structure du travail

```text
300154023/
├── README.md
├── images/
│   ├── 01-git-init-status.png
│   ├── 02-modification-diff.png
│   ├── 03-premiers-commits.png
│   ├── 04-creation-branche.png
│   ├── 05-merge-branche.png
│   └── 06-git-status-final.png
└── MonProjet/
    ├── README.md
    └── login.txt
```

---

## 1️⃣ Création du projet et initialisation du dépôt

```powershell
mkdir MonProjet
cd MonProjet
"# Mon premier projet" | Set-Content README.md -Encoding UTF8
git init
git status
```

Le fichier `README.md` apparaît comme **non suivi** (*Untracked*) : Git le voit, mais ne l'enregistre pas encore.

<img src="images/01-git-init-status.png" alt="git init et git status" width="700">

---

## 2️⃣ Premier commit

```powershell
git add README.md
git commit -m "Premier commit : création du README"
```

---

## 3️⃣ Modification et examen des changements

Une ligne de description est ajoutée au fichier :

```powershell
"Bienvenue dans mon premier projet du cours INF1083." | Add-Content README.md -Encoding UTF8
git status
git diff
```

`git status` indique que `README.md` est **modifié**, et `git diff` montre la ligne ajoutée (précédée d'un `+`).

<img src="images/02-modification-diff.png" alt="git status et git diff" width="700">

---

## 4️⃣ Deuxième commit et historique

```powershell
git add README.md
git commit -m "Ajout de la description du projet"
git log --oneline
```

<img src="images/03-premiers-commits.png" alt="Historique des deux premiers commits" width="700">

---

## 5️⃣ Création d'une branche

```powershell
git checkout -b fonctionnalite-login
git branch
```

L'astérisque (`*`) indique la branche active : `fonctionnalite-login`.

<img src="images/04-creation-branche.png" alt="Création de la branche fonctionnalite-login" width="700">

Dans cette branche, j'ai ajouté la fonctionnalité de connexion (une ligne dans `README.md` et un nouveau fichier `login.txt`) :

```powershell
git add README.md login.txt
git commit -m "Ajout de la fonctionnalité de connexion"
```

---

## 6️⃣ Fusion de la branche

```powershell
git checkout master
git merge fonctionnalite-login
git log --oneline --graph --all
```

La branche `master` n'avait pas changé depuis la création de la branche : Git a donc fait une fusion **Fast-forward**. Les trois commits se trouvent maintenant dans `master`.

<img src="images/05-merge-branche.png" alt="Fusion de la branche" width="700">

---

## 7️⃣ Vérification finale

```powershell
git status
git branch
```

Le répertoire de travail est **propre** (*working tree clean*) et la branche active est `master`.

<img src="images/06-git-status-final.png" alt="État final du dépôt" width="700">

---

## 8️⃣ Publication sur GitHub

Le projet a été publié sur mon compte GitHub, dans le dépôt [MonProjet](https://github.com/Silaje123/MonProjet) :

```powershell
gh repo create MonProjet --public --source=. --remote=origin --push
git push origin --all
```

La première commande crée le dépôt public sur GitHub, le relie au dépôt local (`origin`) et envoie la branche `master`. La deuxième envoie aussi la branche `fonctionnalite-login`.

---

## 🧠 Commandes Git utilisées

| Commande | Utilité |
|---|---|
| `git init` | Initialiser un dépôt Git |
| `git status` | Vérifier l'état du dépôt |
| `git add <fichier>` | Ajouter un fichier à la zone de préparation |
| `git commit -m "message"` | Enregistrer une version (commit) |
| `git diff` | Afficher les modifications non validées |
| `git log --oneline` | Afficher l'historique compact |
| `git checkout -b <branche>` | Créer une branche et s'y placer |
| `git branch` | Lister les branches |
| `git checkout master` | Revenir sur la branche principale |
| `git merge <branche>` | Fusionner une branche |
| `gh repo create MonProjet --public --source=. --remote=origin --push` | Créer le dépôt sur GitHub et le publier |
| `git push origin --all` | Envoyer toutes les branches sur GitHub |

---

## ✅ Résultat

- Un dépôt Git local a été créé.
- Trois versions du projet ont été enregistrées avec des messages clairs.
- Les modifications ont été vérifiées avec `git diff`.
- Une fonctionnalité a été développée dans une branche séparée, puis fusionnée dans `master`.
- Le dépôt final est propre et publié sur GitHub.

---

## 📝 Conclusion

Ce laboratoire m'a permis de comprendre comment Git garde l'historique d'un projet. Chaque commit est une photo du projet à un moment précis, ce qui permet de revenir en arrière en cas d'erreur. Les branches permettent de développer une nouvelle fonctionnalité sans risquer de briser la version principale, puis de l'intégrer une fois terminée.

---

**INF1083 — Utilisation de Git | 300154023**
