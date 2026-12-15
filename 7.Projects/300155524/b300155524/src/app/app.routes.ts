import { Routes } from '@angular/router';
import { ProjectListComponent } from './project-list.component';
import { ProjectDetailComponent } from './project-detail.component';
import { ProjectAddComponent } from './project-add.component';

export const routes: Routes = [
  { path: '', component: ProjectListComponent },
  { path: 'detail/:id', component: ProjectDetailComponent },
  { path: 'add', component: ProjectAddComponent },
];
