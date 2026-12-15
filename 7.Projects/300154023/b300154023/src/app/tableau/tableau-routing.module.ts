import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { DetailComponent } from '../shared/detail.component'
import { TableauComponent } from './tableau.component'

const routes: Routes = [
  { path: 'default', component: TableauComponent },
  { path: 'detail/:id', component: DetailComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class TableauRoutingModule {}
