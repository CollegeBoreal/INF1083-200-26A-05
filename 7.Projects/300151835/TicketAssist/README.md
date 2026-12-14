# Ticket Assist

Travail 7 · INF1083 · Liza Benhammouche · 300151835

Application mobile NativeScript Angular de suivi des tickets de soutien informatique. Elle propose trois pages avec une navigation par boutons.

- **Accueil** affiche le nombre de tickets ouverts.
- **Nouveau ticket** valide le titre et la description, puis enregistre la demande.
- **Liste des tickets** présente les demandes et permet de fermer un ticket.

Le modèle utilisé est `@nativescript/template-blank-ng`. Aucun plugin tiers supplémentaire. L’application utilise les modules NativeScript Angular pour la navigation et les formulaires. L’API HTTP en Node.js enregistre les tickets dans SQLite.

## Démonstration Android avec PowerShell

Dans le dossier de ce projet, lancer `node .\api.mjs` dans un premier terminal. Utiliser Node.js 26 pour l’API SQLite. L’API écoute uniquement sur le PC local. L’émulateur Android Studio la joint à l’adresse `10.0.2.2:3210`.

Dans Android Studio, ouvrir l’émulateur Android. Dans un deuxième terminal PowerShell ouvert dans ce dossier, lancer `.\Lancer-Android.ps1`. Le script installe les dépendances du projet déjà préparé et lance NativeScript sur Android.

Pour les captures, ouvrir l’accueil, créer un ticket « Imprimante hors ligne », puis afficher la liste avec le ticket fermé. Redémarrer l’application et vérifier que le ticket est toujours présent. Ajouter les captures obtenues dans le dossier `images` du devoir.
