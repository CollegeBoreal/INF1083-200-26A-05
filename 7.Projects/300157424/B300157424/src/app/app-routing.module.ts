import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

// 5 pages, chargées seulement quand on les ouvre (lazy loading)
const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', loadChildren: () => import('~/app/home/home.module').then((m) => m.HomeModule) },
  { path: 'vehicules', loadChildren: () => import('~/app/vehicules/vehicules.module').then((m) => m.VehiculesModule) },
  { path: 'entretiens', loadChildren: () => import('~/app/entretiens/entretiens.module').then((m) => m.EntretiensModule) },
  { path: 'depenses', loadChildren: () => import('~/app/depenses/depenses.module').then((m) => m.DepensesModule) },
  { path: 'parametres', loadChildren: () => import('~/app/parametres/parametres.module').then((m) => m.ParametresModule) },
]

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}
