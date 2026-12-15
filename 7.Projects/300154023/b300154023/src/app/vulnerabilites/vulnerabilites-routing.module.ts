import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { DetailComponent } from '../shared/detail.component'
import { VulnerabilitesComponent } from './vulnerabilites.component'

const routes: Routes = [
  { path: 'default', component: VulnerabilitesComponent },
  { path: 'detail/:id', component: DetailComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class VulnerabilitesRoutingModule {}
