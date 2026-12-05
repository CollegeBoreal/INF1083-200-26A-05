# 🚗 CarCare — Smart Vehicle Management

**Étudiant :** Ouassim Ahmed Benamira  
**Numéro étudiant :** 300150564  
**Cours :** INF1083 — Développement d'applications  
**Collège :** Collège Boréal  
**Projet :** 7.Projects  

---

## 📱 Présentation

**CarCare** est une application mobile développée avec **NativeScript et Angular** permettant de gérer les informations importantes liées à un véhicule.

L'application permet notamment de :

- gérer ses véhicules ;
- suivre le kilométrage ;
- planifier les entretiens ;
- ajouter et compléter des opérations de maintenance ;
- enregistrer les dépenses automobiles ;
- calculer automatiquement les coûts ;
- afficher le prochain entretien ;
- calculer un **Vehicle Health Score** ;
- conserver les données localement ;
- configurer les préférences de l'application.

L'application utilise des données partagées entre les différentes pages. Une modification effectuée dans une page peut donc avoir un impact automatiquement sur les autres pages.

---

## 🎯 Objectif du projet

L'objectif était de créer une application mobile complète utilisant les concepts étudiés pendant le cours INF1083.

CarCare a été conçue comme une application **dynamique et interactive**.

Les informations affichées ne sont pas simplement statiques : elles sont calculées à partir des données enregistrées par l'utilisateur.

Par exemple :

- modifier le kilométrage d'un véhicule met à jour les informations du Dashboard ;
- le kilométrage influence automatiquement les échéances de maintenance ;
- compléter une maintenance modifie le prochain entretien ;
- ajouter une dépense met à jour automatiquement les statistiques ;
- les données sont conservées après le redémarrage de l'application.

---

## 🎨 Maquette de l'application

Une maquette a été préparée afin de présenter l'organisation générale de CarCare, ses principales pages et son système de navigation.

La maquette présente :

- Dashboard ;
- Maintenance ;
- Expenses ;
- My Vehicles ;
- Settings ;
- navigation avec SideDrawer.

![Maquette CarCare](images/07-maquette-carcare.png)

---

## 🛠️ Technologies utilisées

Le projet utilise :

- NativeScript ;
- Angular ;
- TypeScript ;
- HTML ;
- SCSS ;
- RxJS ;
- NativeScript Forms ;
- ApplicationSettings ;
- NativeScript UI SideDrawer ;
- Android Emulator.

---

## 🧩 Template utilisé

Le projet utilise une architecture NativeScript Angular avec plusieurs pages.

La navigation principale est organisée avec un **SideDrawer**, ce qui permet d'accéder facilement aux différentes sections de l'application.

---

## 🔌 Plugin utilisé

Le projet utilise :

`nativescript-ui-sidedrawer`

Ce plugin permet d'intégrer un menu latéral de navigation dans l'application.

Marketplace NativeScript :

https://market.nativescript.org/

---

# 📱 Pages de l'application

CarCare possède cinq pages principales.

---

## 🏠 1. Dashboard

Le Dashboard donne une vue générale de l'état du véhicule.

Il affiche dynamiquement :

- le véhicule principal ;
- l'année du véhicule ;
- le kilométrage actuel ;
- la distance avant le prochain entretien ;
- le prochain service recommandé ;
- le **Vehicle Health Score** ;
- le coût total enregistré ;
- le nombre de dépenses ;
- la dernière dépense.

Le Dashboard utilise les données enregistrées dans les autres sections de l'application.

Par exemple, après avoir modifié le kilométrage du véhicule à **29 000 km**, les calculs du Dashboard sont automatiquement actualisés.

Le prochain entretien affiché est actuellement **Tire Rotation à 32 000 km**, soit **3 000 km restants**.

Le Vehicle Health Score actuel est de **100/100**.

![Dashboard](images/01-dashboard.png)

---

## 🔧 2. Maintenance

La page Maintenance permet de gérer les opérations d'entretien du véhicule.

Elle contient plusieurs services comme :

- Oil Change ;
- Tire Rotation ;
- Brake Inspection ;
- Battery Check ;
- Air Filter.

Chaque maintenance possède :

- un nom ;
- une description ;
- un kilométrage cible ;
- un statut ;
- une distance restante ;
- une action pour compléter ou réactiver la maintenance ;
- une action pour supprimer la maintenance.

Les statuts sont calculés automatiquement :

- `PENDING` ;
- `UPCOMING` ;
- `COMPLETED` ;
- `OVERDUE`.

L'utilisateur peut également ajouter une nouvelle opération de maintenance avec :

- Service Name ;
- Description ;
- Target Mileage.

Lorsque le kilométrage du véhicule change, les distances restantes sont recalculées automatiquement.

Lorsqu'une maintenance est marquée comme terminée, le prochain service est également recalculé.

Dans l'état actuel de l'application :

- Oil Change est terminé ;
- 4 opérations sont en attente ;
- 1 opération est complétée ;
- Tire Rotation est le prochain entretien.

![Maintenance](images/02-maintenance.png)

---

## 💰 3. Expenses

La page Expenses permet d'enregistrer et d'analyser les dépenses liées au véhicule.

L'utilisateur peut ajouter :

- une description ;
- une catégorie ;
- un montant.

Les catégories disponibles comprennent notamment :

- Fuel ;
- Maintenance ;
- Insurance ;
- Repairs ;
- Parking ;
- Car Wash ;
- Other.

L'application calcule automatiquement :

- Total Expenses ;
- Number of Expenses ;
- Average Expense ;
- Highest Expense.

Une dépense de carburant de **75,50 $** a été enregistrée pour tester le fonctionnement de la page.

Après l'ajout, les statistiques sont recalculées automatiquement.

![Expenses](images/03-expenses-history.png)

---

## 🚘 4. My Vehicles

La page **My Vehicles** permet de gérer les véhicules enregistrés dans CarCare.

L'utilisateur peut :

- ajouter un véhicule ;
- modifier un véhicule ;
- supprimer un véhicule ;
- modifier son kilométrage.

Chaque véhicule contient :

- Make ;
- Model ;
- Year ;
- Mileage.

Le garage affiche également automatiquement :

- le nombre de véhicules ;
- le kilométrage total.

Le véhicule utilisé pour tester l'application est :

**Porsche Macan — 2024 — 29 000 km**

La modification du kilométrage est automatiquement utilisée par les pages Dashboard et Maintenance.

![My Vehicles](images/04-my-vehicles.png)

---

## ⚙️ 5. Settings

La page Settings permet de personnaliser certaines préférences de CarCare.

Elle permet notamment de gérer :

### Notifications

Activation ou désactivation des rappels de maintenance.

### Preferred Unit

L'utilisateur peut choisir entre :

- Kilometers ;
- Miles.

La préférence sélectionnée est sauvegardée localement.

### Application

La page affiche également :

- CarCare ;
- Version 1.0.0.

### Developer

Les informations du développeur sont affichées :

**Ouassim Ahmed Benamira**  
**Student #300150564**  
**INF1083 — Développement d'applications**  
**Collège Boréal**

Un bouton permet également de réinitialiser les paramètres.

![Settings](images/06-settings.png)

---

# 🧭 Navigation

CarCare utilise un **SideDrawer** pour permettre la navigation entre les différentes pages.

Le menu contient :

- Dashboard ;
- Maintenance ;
- Expenses ;
- My Vehicles ;
- Settings.

Cette navigation permet de passer rapidement d'une fonctionnalité à une autre.

![Navigation](images/05-navigation-menu.png)

---

# 🔄 Fonctionnement dynamique

Un des objectifs principaux de CarCare est de faire communiquer les différentes sections de l'application.

Les données ne sont donc pas indépendantes.

### Exemple

Si le kilométrage du véhicule passe de :

`28 450 km`

à :

`29 000 km`

CarCare met automatiquement à jour :

- le Dashboard ;
- la distance avant le prochain entretien ;
- les statuts Maintenance ;
- le Vehicle Health Score.

De la même manière, lorsqu'un entretien est marqué comme complété, le prochain entretien disponible est automatiquement sélectionné.

---

# 📝 Gestion dynamique des données

CarCare permet plusieurs opérations de type CRUD.

## Vehicles

- Create → ajouter un véhicule ;
- Read → afficher les véhicules ;
- Update → modifier un véhicule ;
- Delete → supprimer un véhicule.

## Maintenance

- Create → ajouter une maintenance ;
- Read → afficher les maintenances ;
- Update → modifier le statut Completed/Pending ;
- Delete → supprimer une maintenance.

## Expenses

- Create → ajouter une dépense ;
- Read → afficher l'historique ;
- Delete → supprimer une dépense.

Ces opérations rendent l'application interactive et permettent à l'utilisateur de modifier réellement les informations affichées.

---

# 💾 Sauvegarde locale

Les données sont enregistrées avec **ApplicationSettings** de NativeScript.

Les principales données sauvegardées sont :

- véhicules ;
- kilométrage ;
- maintenance ;
- dépenses ;
- préférences ;
- unité de distance ;
- rappels de maintenance.

Cela permet de conserver les informations même après la fermeture ou le redémarrage de l'application.

Un test de redémarrage a été effectué avec succès.

Après redémarrage, CarCare conservait notamment :

- Porsche Macan ;
- 29 000 km ;
- Oil Change complété ;
- la dépense de 75,50 $ ;
- Kilometers comme unité préférée.

---

# 🧮 Calculs automatiques

CarCare effectue plusieurs calculs dynamiques.

### Distance avant maintenance

La distance restante est calculée à partir de :

`Target Mileage - Current Mileage`

Exemple :

`32 000 - 29 000 = 3 000 km`

---

### Statistiques Expenses

Les statistiques sont calculées à partir des dépenses enregistrées :

- somme totale ;
- moyenne ;
- dépense maximale ;
- nombre de dépenses.

---

### Vehicle Health Score

Le Dashboard calcule également un **Vehicle Health Score**.

Le score dépend de l'état des opérations de maintenance.

Les services en retard ou proches de leur échéance peuvent réduire le score.

Une fois les opérations importantes complétées, le score est automatiquement recalculé.

Dans le test actuel :

`Vehicle Health Score = 100 / 100`

---

# 🎨 Interface utilisateur

L'interface de CarCare utilise un thème sombre inspiré des applications automobiles modernes.

Palette principale :

- Background : `#101820`
- Cards : `#1d2a36`
- Accent : `#ff8c42`
- Texte principal : blanc
- Texte secondaire : bleu-gris
- Completed : vert
- Overdue : rouge

Les éléments principaux utilisent :

- cartes arrondies ;
- grands titres ;
- boutons d'action ;
- indicateurs de statut ;
- informations regroupées par sections.

---

# 🧪 Tests effectués

Plusieurs tests ont été réalisés pendant le développement.

### Navigation

- ouverture du SideDrawer ;
- navigation entre les cinq pages ;
- retour au Dashboard.

### Vehicles

- ajout ;
- modification ;
- changement du kilométrage ;
- suppression ;
- persistance.

### Maintenance

- affichage des services ;
- ajout d'une maintenance ;
- suppression d'une maintenance ;
- passage de Pending à Completed ;
- recalcul du prochain entretien ;
- recalcul de la distance restante.

### Expenses

- ajout d'une dépense ;
- sélection de catégorie ;
- calcul du total ;
- calcul de la moyenne ;
- calcul de la dépense maximale.

### Settings

- changement d'unité ;
- sauvegarde de Kilometers ;
- vérification après redémarrage.

### Persistance

L'application a été complètement arrêtée puis relancée.

Les données étaient toujours disponibles après le redémarrage.

---

# ▶️ Exécution du projet

Depuis le dossier du projet :

```powershell
ns run android