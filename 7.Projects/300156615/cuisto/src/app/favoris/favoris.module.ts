import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { SharedModule } from '../shared/shared.module'
import { FavorisRoutingModule } from './favoris-routing.module'
import { FavorisComponent } from './favoris.component'

@NgModule({
  imports: [NativeScriptCommonModule, SharedModule, FavorisRoutingModule],
  declarations: [FavorisComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FavorisModule {}
