# Connexion SSH à GitHub

Lyes Medjahed · INF1083 · 300153676

Pour envoyer mes travaux depuis Git, j’ai généré une clé SSH Ed25519, configuré l’hôte `github.com` dans `~/.ssh/config` et ajouté ma clé publique à mon compte GitHub. J’ai ensuite configuré le dépôt distant pour utiliser SSH.

## Vérification

```bash
ssh -T git@github.com
```

![Vérification de la connexion SSH à GitHub](images/0e46c23c-de9a-4b71-9aa1-0e36b831dd95.png)
