# 🧰 INF1083 — IDE, Git et SSH

## 👤 Étudiant

**Nom :** Ahmed Islam Belkacemi  
**Matricule :** 300147065  
**Cours :** INF1083 — Développement d'applications  
**Session :** Automne 2026  

---

## 🎯 Objectif

L'objectif de cette activité est de préparer et vérifier mon environnement de développement pour le cours INF1083.

Le travail comprend la configuration de Git, l'utilisation du dépôt GitHub du cours, la configuration de l'accès SSH et la vérification de Visual Studio Code.

---

## 📁 Répertoire de travail

Le dépôt du cours est disponible localement dans :

```text
C:\Users\ahmed\INF1083-clone
```

Le répertoire utilisé pour cette activité est :

```text
1.Referentiel\1.IDE\300147065
```

Structure du travail :

```text
300147065/
├── README.md
└── images/
    ├── 01-git-configuration.png
    ├── 02-ssh-github.png
    └── 03-vscode-version.png
```

---

## 1️⃣ Configuration de Git

Git a été configuré avec mon nom et mon adresse courriel.

Commandes utilisées :

```powershell
git config --global user.name
git config --global user.email
```

Configuration vérifiée :

- **Nom :** Ahmed Islam Belkacemi
- **Courriel :** nexttoyou.nt@gmail.com

### 📸 Vérification Git

<img src="images/01-git-configuration.png" alt="Configuration Git" width="700">

---

## 2️⃣ Configuration SSH avec GitHub

Une clé SSH de type `ed25519` a été créée avec la commande :

```powershell
ssh-keygen -t ed25519 -C "nexttoyou.nt@gmail.com"
```

La clé publique a ensuite été ajoutée au compte GitHub.

La connexion SSH a été testée avec :

```powershell
ssh -T git@github.com
```

Résultat obtenu :

```text
Hi Ahmedboreal! You've successfully authenticated, but GitHub does not provide shell access.
```

Ce résultat confirme que l'authentification SSH avec GitHub fonctionne correctement.

### 📸 Vérification SSH

<img src="images/02-ssh-github.png" alt="Authentification SSH GitHub" width="700">

---

## 3️⃣ Dépôt distant GitHub

L'adresse du dépôt distant a été vérifiée avec :

```powershell
git remote --verbose
```

Le dépôt utilise maintenant SSH pour les opérations `fetch` et `push` :

```text
origin  git@github.com:CollegeBoreal/INF1083-200-26A-05.git (fetch)
origin  git@github.com:CollegeBoreal/INF1083-200-26A-05.git (push)
```

Cette configuration permet d'utiliser les commandes Git habituelles avec l'authentification SSH.

---

## 4️⃣ Visual Studio Code

Visual Studio Code est installé et fonctionnel sur l'ordinateur.

La version a été vérifiée avec :

```powershell
code --version
```

Version obtenue :

```text
1.149.0
x64
```

### 📸 Vérification de Visual Studio Code

<img src="images/03-vscode-version.png" alt="Version Visual Studio Code" width="700">

---

## 5️⃣ Commandes principales utilisées

| Commande | Utilité |
|---|---|
| `git config --global user.name` | Vérifier le nom Git |
| `git config --global user.email` | Vérifier le courriel Git |
| `ssh-keygen -t ed25519` | Générer une clé SSH |
| `ssh -T git@github.com` | Tester l'authentification SSH |
| `git remote --verbose` | Vérifier l'adresse du dépôt distant |
| `git remote set-url origin ...` | Modifier l'adresse du dépôt distant |
| `code --version` | Vérifier l'installation de Visual Studio Code |

---

## ✅ Résultat

À la fin de cette activité :

- Git est configuré avec mon identité.
- Le dépôt INF1083 est disponible localement.
- Une clé SSH a été créée.
- La clé publique est associée à mon compte GitHub.
- L'authentification SSH avec GitHub fonctionne.
- Le dépôt distant utilise maintenant SSH.
- Visual Studio Code est installé et fonctionnel.
- Les captures nécessaires sont intégrées au README.

---

## 📝 Conclusion

Cette activité m'a permis de préparer correctement mon environnement de développement pour le cours INF1083.

J'ai configuré Git, mis en place l'authentification SSH avec GitHub, vérifié le dépôt distant et confirmé le fonctionnement de Visual Studio Code.

---

**🚀 INF1083 — Développement d'applications | 300147065**