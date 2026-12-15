# 🧰 INF1083 — IDE, Git et SSH

## 👤 Étudiant

**Nom :** Ngouontche Silaje Michel Stive  
**Matricule :** 300154023  
**Compte GitHub :** [Silaje123](https://github.com/Silaje123)  
**Cours :** INF1083 — Développement d'applications  
**Session :** Automne 2026  

---

## 🎯 Objectif

Préparer mon environnement de développement pour le cours INF1083 :

- configurer Git avec mon identité;
- cloner le dépôt du cours dans mon répertoire `Developer`;
- créer et configurer une clé SSH pour GitHub;
- utiliser l'adresse SSH du dépôt pour envoyer mon travail;
- vérifier l'installation de Visual Studio Code.

---

## 📁 Répertoire de travail

Le dépôt du cours a été cloné dans le répertoire de développement :

```powershell
mkdir Developer
cd Developer
git clone https://github.com/CollegeBoreal/INF1083-200-26A-05.git
cd INF1083-200-26A-05/1.Referentiel/1.IDE
```

Structure de mon travail :

```text
300154023/
├── README.md
└── images/
    ├── 01-git-configuration.png
    ├── 02-cle-ssh.png
    ├── 03-vscode-version.png
    ├── 04-git-remote-ssh.png
    └── 05-test-ssh-github.png
```

---

## 1️⃣ Configuration de Git

L'éditeur par défaut a été remplacé par `nano` :

```powershell
git config --global core.editor "nano"
```

La section `[user]` du fichier `~/.gitconfig` contient mon nom d'utilisateur GitHub et mon courriel :

```ini
[core]
        editor = nano

[user]
        name = Silaje123
        email = Michelstivesilajengouontche@gmail.com
```

Vérification :

```powershell
git config --global user.name
git config --global user.email
git config --global core.editor
```

<img src="images/01-git-configuration.png" alt="Configuration de Git" width="700">

---

## 2️⃣ Clé SSH

Une clé SSH de type `ed25519` a été générée sans phrase de passe :

```powershell
ssh-keygen -t ed25519 -C "Michelstivesilajengouontche@gmail.com"
```

Dans le répertoire `~/.ssh`, la clé a été enregistrée sous les noms demandés (`ma_cle.pk` pour la clé privée et `ma_cle.pub` pour la clé publique). J'ai utilisé `cp` plutôt que `mv` pour garder aussi les fichiers d'origine :

```powershell
cd ~/.ssh
cp id_ed25519 ma_cle.pk
cp id_ed25519.pub ma_cle.pub
```

Le fichier de configuration `~/.ssh/config` indique à SSH quelle clé utiliser pour GitHub :

```text
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/ma_cle.pk
```

<img src="images/02-cle-ssh.png" alt="Clé SSH et fichier de configuration" width="700">

La clé **publique** (`ma_cle.pub`) a été ajoutée à mon compte GitHub (*Settings → SSH and GPG keys → New SSH key*). La clé privée (`ma_cle.pk`) reste uniquement sur mon ordinateur et n'est jamais publiée.

---

## 3️⃣ Visual Studio Code

Visual Studio Code est installé et fonctionnel :

```powershell
code --version
```

<img src="images/03-vscode-version.png" alt="Version de Visual Studio Code" width="700">

---

## 4️⃣ Adresse SSH du dépôt du cours

L'adresse du dépôt distant a été changée de HTTPS à SSH :

```powershell
git remote set-url origin git@github.com:CollegeBoreal/INF1083-200-26A-05.git
git remote --verbose
```

<img src="images/04-git-remote-ssh.png" alt="Dépôt distant en SSH" width="700">

---

## 5️⃣ Test de la connexion SSH avec GitHub

```powershell
ssh -T git@github.com
```

Le message de bienvenue confirme que GitHub reconnaît ma clé :

<img src="images/05-test-ssh-github.png" alt="Test SSH avec GitHub" width="700">

---

## 6️⃣ Envoi du travail

```powershell
git add 300154023
git status
git commit --message ":star: Mon premier commentaire"
git pull --no-edit
git push
```

---

## 🧠 Commandes utilisées

| Commande | Utilité |
|---|---|
| `git clone <url>` | Copier le dépôt du cours sur mon ordinateur |
| `git config --global core.editor "nano"` | Choisir `nano` comme éditeur |
| `git config --global --edit` | Ajouter mon nom et mon courriel |
| `ssh-keygen -t ed25519 -C "<courriel>"` | Générer une clé SSH |
| `ssh -T git@github.com` | Tester l'authentification SSH |
| `git remote set-url origin <url>` | Utiliser l'adresse SSH du dépôt |
| `git remote --verbose` | Vérifier l'adresse du dépôt distant |
| `git add` / `git commit` | Préparer et valider mes fichiers |
| `git pull --no-edit` | Mettre à jour mon répertoire local |
| `git push` | Envoyer mon travail sur GitHub |
| `code --version` | Vérifier Visual Studio Code |

---

## ✅ Résultat

- Git est configuré avec mon identité et l'éditeur `nano`.
- Le dépôt du cours est cloné dans `~/Developer`.
- Ma clé SSH est créée, renommée, configurée et associée à mon compte GitHub.
- Le dépôt du cours utilise l'adresse SSH.
- Visual Studio Code est installé.

---

**INF1083 — Développement d'applications | 300154023**
