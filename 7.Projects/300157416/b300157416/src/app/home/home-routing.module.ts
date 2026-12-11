import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { RecetteDetailComponent } from '../shared/recette-detail/recette-detail.component'
import { CategorieComponent } from './categorie/categorie.component'
import { HomeComponent } from './home.component'

const routes: Routes = [
  { path: 'default', component: HomeComponent },
  { path: 'categorie/:nom', component: CategorieComponent },
  { path: 'recette/:id', component: RecetteDetailComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class HomeRoutingModule {}
