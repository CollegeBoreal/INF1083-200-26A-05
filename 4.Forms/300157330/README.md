# 🌿 Club Boréal

- **Cours** · INF1083 — Développement d’applications
- **Numéro étudiant** · 300157330
- **Projet** · `B300157330`

## Présentation

Club Boréal est une application Android développée avec NativeScript et Angular. Elle propose un formulaire d’inscription de démonstration avec deux champs obligatoires : le courriel et le nom d’utilisateur.

Le formulaire utilise `ReactiveFormsModule` et `FormBuilder` pour vérifier la saisie. Un avertissement apparaît si un champ obligatoire est vide ou si le courriel est invalide. Quand les deux champs sont valides, l’application affiche **✅ Formulaire validé !**. La validation se fait dans l’application.

J’ai personnalisé l’écran avec un fond vert menthe, un bouton vert foncé, des emojis et un fondu de 300 ms à l’apparition du formulaire.

## Lancer l’application

Avec l’environnement Android configuré et l’émulateur démarré, ouvrir PowerShell dans le dossier `B300157330`, puis exécuter :

```powershell
npm.cmd install
ns.cmd run android
```

## Captures d’écran

### ⚠️ Champs obligatoires vides

![Formulaire Club Boréal avec un avertissement lorsque les champs sont vides](images/formulaire-erreur.png)

### ✅ Saisie valide

![Formulaire Club Boréal avec des données fictives et le message de validation](images/formulaire-valide.png)