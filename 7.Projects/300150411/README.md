# Projet — EasyTasks

**Étudiant :** Bourhane Kessouri  
**Numéro étudiant :** 300150411  
**Cours :** INF1083 — Développement d'applications  
**Projet :EasyTasks

## 🎯 Objectif du projet

L'objectif de ce projet est de développer une application mobile avec NativeScript et Angular.

J'ai choisi de créer EasyTasks, une application simple qui permet d'organiser les tâches quotidiennes et de consulter des exemples de tâches provenant d'une API publique.

 ## l'application  
<image src=images/098765.png width=50% height=50% > </image>


### 1. Accueil (Home)

Cette page présente le nom de l'application et son objectif.

Le fichier utilisé est :

`src/app/home/home.component.html`

Exemple de code :

```html
<ActionBar title="EasyTasks"></ActionBar>

<ScrollView>
    <StackLayout padding="20">
        <Label
            text="Bienvenue sur EasyTasks !"
            class="h1 text-center">
        </Label>

        <Label
            text="Organisez facilement vos tâches quotidiennes."
            textWrap="true">
        </Label>
    </StackLayout>
</ScrollView>
```

### 2. Mes tâches (Tasks)

Cette page permet d'ajouter et de supprimer des tâches.

Fichiers utilisés :
- `src/app/Tasks/tasks.component.ts`
- `src/app/Tasks/tasks.component.html`

La fonction `addTask()` ajoute une tâche à la liste, tandis que `removeTask()` permet de la supprimer.

Exemple de code TypeScript :

```ts
addTask(): void {
    if (this.newTask.trim() !== '') {
        this.tasks.push(this.newTask.trim());
        this.newTask = '';
    }
}

removeTask(index: number): void {
    this.tasks.splice(index, 1);
}
```

Dans le fichier HTML, nous utilisons un champ de texte et un bouton pour ajouter les tâches :

```html
<TextField
    hint="Entrez une nouvelle tâche"
    [(ngModel)]="newTask">
</TextField>

<Button
    text="Ajouter une tâche"
    (tap)="addTask()">
</Button>
```

### 3. Exemples de tâches (Examples)

Cette page récupère des données depuis Internet avec HttpClient.

Fichiers utilisés :
- `src/app/Examples/examples.component.ts`
- `src/app/Examples/examples.component.html`

API utilisée :

`https://jsonplaceholder.typicode.com/todos?_limit=10`

Exemple de code :

```ts
this.http.get<any[]>(
    'https://jsonplaceholder.typicode.com/todos?_limit=10'
).subscribe({
    next: (data) => {
        this.tasks = data;
    },
    error: () => {
        this.errorMessage = 'Impossible de charger les tâches.';
    }
});
```

Les données reçues sont ensuite affichées dans la page avec des composants `Label`.

## 🧭 Navigation entre les pages

Pour permettre à l'utilisateur de passer d'une page à l'autre, j'ai créé une navigation en bas de l'application.

Le fichier utilisé est :

`src/app/app.component.html`

Les trois boutons permettent d'accéder aux pages Accueil, Mes tâches et Exemples.

Les routes sont configurées dans :

`src/app/app.routes.ts`

Exemple :

```ts
{
    path: 'tasks',
    loadComponent: () => import('./Tasks/tasks.component')
      .then(m => m.TasksComponent)
},
```

Cette méthode permet de charger chaque page séparément.

## 🛠️ Technologies et outils utilisés

- NativeScript : création de l'application mobile.
- Angular : gestion des composants et des pages.
- TypeScript : programmation des fonctionnalités.
- NativeScript CommonModule : utilisation des composants et directives.
- NativeScript FormsModule : liaison des champs de formulaire.
- HttpClient : communication avec l'API.
- JSONPlaceholder : données de démonstration.
- Visual Studio Code : écriture et modification du code.
- Android Emulator : exécution et test de l'application.

## ⚙️ Création et exécution du projet

Le projet a été créé avec la commande :

```powershell
ns create EasyTasks --template @nativescript/template-blank-ng
```

Pour lancer l'application sur l'émulateur Android :

```powershell
ns run android
```

La compilation et l'installation sur l'émulateur Android ont été effectuées avec succès.
<image src=images/0987.png width=50% height=50% > </image> 
...........................................................
<image src=images/099.png width=50% height=50% > </image>

## 🧪 Tests réalisés

Les vérifications portent sur :
- L'ouverture de l'application et l'affichage de l'accueil.
- La navigation entre les trois pages.
- L'ajout d'une tâche.
- La suppression d'une tâche.
- La récupération et l'affichage des exemples depuis l'API.

## 📌 Conclusion

Ce projet m'a permis de pratiquer le développement mobile avec NativeScript et Angular.

J'ai appris à créer des composants, organiser plusieurs pages, utiliser les routes, gérer des listes et communiquer avec une API publique.

EasyTasks est une application simple qui met en pratique les principales notions étudiées dans le cours INF1083.
