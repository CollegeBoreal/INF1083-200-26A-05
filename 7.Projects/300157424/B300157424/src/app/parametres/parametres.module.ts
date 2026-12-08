import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { ParametresRoutingModule } from './parametres-routing.module'
import { ParametresComponent } from './parametres.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, ParametresRoutingModule],
  declarations: [ParametresComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ParametresModule {}
