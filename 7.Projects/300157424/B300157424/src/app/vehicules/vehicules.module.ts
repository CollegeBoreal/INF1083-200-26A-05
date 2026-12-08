import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { VehiculesRoutingModule } from './vehicules-routing.module'
import { VehiculesComponent } from './vehicules.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, VehiculesRoutingModule],
  declarations: [VehiculesComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class VehiculesModule {}
