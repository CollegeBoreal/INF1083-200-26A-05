import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular';
import { ProjectService } from './project.service';
import { ProjectItem } from './project.model';

@Component({
  selector: 'ns-project-detail',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: `
    <ActionBar [title]="project ? project.title : 'Détail projet'">
      <NavigationButton text="Retour" (tap)="goBack()"></NavigationButton>
    </ActionBar>
    <StackLayout padding="16" *ngIf="project">
      <Label [text]="project.title" fontSize="22" fontWeight="bold" marginBottom="8"></Label>
      <Label [text]="'Catégorie : ' + project.category" fontSize="15" marginBottom="6"></Label>
      <Label [text]="'Statut : ' + project.status" fontSize="15" marginBottom="12"></Label>
      <Label [text]="project.summary" fontSize="15" textWrap="true" color="#334155" marginBottom="20"></Label>
      <Button text="Retour à la liste" (tap)="goBack()" backgroundColor="#334155" color="#ffffff" borderRadius="8"></Button>
    </StackLayout>
  `,
})
export class ProjectDetailComponent implements OnInit {
  project?: ProjectItem;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly projectService: ProjectService,
    private readonly routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.project = this.projectService.getById(id);
  }

  goBack(): void {
    this.routerExtensions.back();
  }
}
