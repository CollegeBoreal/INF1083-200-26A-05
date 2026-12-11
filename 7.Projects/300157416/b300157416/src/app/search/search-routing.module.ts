import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { RecetteDetailComponent } from '../shared/recette-detail/recette-detail.component'
import { SearchComponent } from './search.component'

const routes: Routes = [
  { path: 'default', component: SearchComponent },
  { path: 'recette/:id', component: RecetteDetailComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class SearchRoutingModule {}
