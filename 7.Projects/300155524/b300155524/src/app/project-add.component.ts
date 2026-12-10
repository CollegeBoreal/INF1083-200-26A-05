import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular';
import { ProjectService } from './project.service';

@Component({
  selector: 'ns-project-add',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar title="Nouveau projet">
      <NavigationButton text="Retour" (tap)="goBack()"></NavigationButton>
    </ActionBar>
    <StackLayout padding="16">
      <Label text="Titre du projet" fontWeight="bold" marginBottom="4"></Label>
      <TextField
        hint="Ex. Contrôle qualité ligne 2"
        [(ngModel)]="title"
        padding="8"
        borderWidth="1"
        borderColor="#cbd5e1"
        borderRadius="8"
        marginBottom="12"
      ></TextField>

      <Label text="Catégorie" fontWeight="bold" marginBottom="4"></Label>
      <TextField
        hint="Ex. Maintenance, Mobile..."
        [(ngModel)]="category"
        padding="8"
        borderWidth="1"
        borderColor="#cbd5e1"
        borderRadius="8"
        marginBottom="12"
      ></TextField>

      <Label text="Description" fontWeight="bold" marginBottom="4"></Label>
      <TextView
        hint="Résumé du projet..."
        [(ngModel)]="summary"
        height="100"
        padding="8"
        borderWidth="1"
        borderColor="#cbd5e1"
        borderRadius="8"
        marginBottom="16"
      ></TextView>

      <Label *ngIf="errorMessage" [text]="errorMessage" color="#dc2626" marginBottom="10"></Label>

      <Button
        text="Enregistrer"
        (tap)="save()"
        backgroundColor="#16a34a"
        color="#ffffff"
        borderRadius="8"
      ></Button>
    </StackLayout>
  `,
})
export class ProjectAddComponent {
  title = '';
  category = 'Maintenance';
  summary = '';
  errorMessage = '';

  constructor(
    private readonly projectService: ProjectService,
    private readonly routerExtensions: RouterExtensions
  ) {}

  save(): void {
    if (!this.title.trim()) {
      this.errorMessage = 'Veuillez saisir un titre de projet.';
      return;
    }
    this.projectService.addProject(this.title, this.category, this.summary);
    this.routerExtensions.back();
  }

  goBack(): void {
    this.routerExtensions.back();
  }
}
