import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { RecipeDetailComponent } from '../shared/recipe-detail/recipe-detail.component'
import { FavorisComponent } from './favoris.component'

const routes: Routes = [
  { path: 'default', component: FavorisComponent },
  { path: 'recipe/:id', component: RecipeDetailComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class FavorisRoutingModule {}
