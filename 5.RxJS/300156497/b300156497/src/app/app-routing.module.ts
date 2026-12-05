import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import {
    NativeScriptRouterModule,
    NSEmptyOutletComponent
} from '@nativescript/angular';

import { SearchModule } from '~/app/search/search.module';

const routes: Routes = [
    {
        path: '',
        redirectTo: '/(homeTab:home/default//browseTab:browse/default//searchTab:search/default)',
        pathMatch: 'full',
    },
    {
        path: 'home',
        component: NSEmptyOutletComponent,
        loadChildren: () => import('~/app/home/home.module').then(m => m.HomeModule),
        outlet: 'homeTab',
    },
    {
        path: 'browse',
        component: NSEmptyOutletComponent,
        loadChildren: () => import('~/app/browse/browse.module').then(m => m.BrowseModule),
        outlet: 'browseTab',
    },
    {
        path: 'search',
        component: NSEmptyOutletComponent,
        children: [
            {
                path: '',
                loadChildren: () => SearchModule,
            },
        ],
        outlet: 'searchTab',
    },
];

@NgModule({
    imports: [NativeScriptRouterModule.forRoot(routes)],
    exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}