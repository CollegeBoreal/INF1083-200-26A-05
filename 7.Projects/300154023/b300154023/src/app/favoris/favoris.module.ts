import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { SharedModule } from '../shared/shared.module'
import { FavorisRoutingModule } from './favoris-routing.module'
import { FavorisComponent } from './favoris.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SharedModule, FavorisRoutingModule],
  declarations: [FavorisComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FavorisModule {}
