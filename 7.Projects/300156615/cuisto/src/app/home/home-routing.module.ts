import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { RecipeDetailComponent } from '../shared/recipe-detail/recipe-detail.component'
import { HomeComponent } from './home.component'

const routes: Routes = [
  { path: 'default', component: HomeComponent },
  { path: 'recipe/:id', component: RecipeDetailComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class HomeRoutingModule {}
