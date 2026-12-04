# Laboratoire 3 — Introduction à Angular

**Malika Haddadi · 300156967 · INF1083**

Le projet `B300156967` affiche une page d’accueil avec le titre **Bienvenue INF1083**, mon nom, mon matricule et le bouton **Cliquez-moi**. Le clic ouvre une boîte de dialogue avec le message **Bonjour !**.

## Lancer l’application

Depuis le dossier de remise, dans PowerShell :

```powershell
cd .\B300156967
npm.cmd ci
npm.cmd start -- --port 4201
```

Ouvrir [http://localhost:4201/](http://localhost:4201/). Le numéro de port peut varier selon la commande de lancement.

## Fonctionnement

La route principale affiche le composant Accueil. L’interpolation Angular affiche le titre défini dans le composant, et la liaison de l’événement de clic déclenche l’affichage du message. La feuille CSS définit la carte centrée et le style du bouton.

## Captures

![Versions des outils Angular](images/01-environnement-angular.webp)

![Compilation et démarrage du serveur](images/02-serveur-angular.webp)

![Page d’accueil et message Bonjour après le clic](images/03-test-bouton-angular.webp)

