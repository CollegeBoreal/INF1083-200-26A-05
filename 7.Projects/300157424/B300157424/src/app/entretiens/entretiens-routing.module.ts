import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { EntretiensComponent } from './entretiens.component'

const routes: Routes = [{ path: '', component: EntretiensComponent }]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class EntretiensRoutingModule {}
