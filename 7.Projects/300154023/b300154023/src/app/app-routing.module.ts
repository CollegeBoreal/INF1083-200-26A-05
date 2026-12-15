import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule, NSEmptyOutletComponent } from '@nativescript/angular'

const routes: Routes = [
  {
    path: '',
    redirectTo:
      '/(tableauTab:tableau/default//vulnerabilitesTab:vulnerabilites/default//favorisTab:favoris/default//aproposTab:apropos/default)',
    pathMatch: 'full',
  },
  {
    path: 'tableau',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('~/app/tableau/tableau.module').then((m) => m.TableauModule),
    outlet: 'tableauTab',
  },
  {
    path: 'vulnerabilites',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('~/app/vulnerabilites/vulnerabilites.module').then((m) => m.VulnerabilitesModule),
    outlet: 'vulnerabilitesTab',
  },
  {
    path: 'favoris',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('~/app/favoris/favoris.module').then((m) => m.FavorisModule),
    outlet: 'favorisTab',
  },
  {
    path: 'apropos',
    component: NSEmptyOutletComponent,
    loadChildren: () => import('~/app/apropos/apropos.module').then((m) => m.AproposModule),
    outlet: 'aproposTab',
  },
]

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}
