import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { SharedModule } from '../shared/shared.module'
import { VulnerabilitesRoutingModule } from './vulnerabilites-routing.module'
import { VulnerabilitesComponent } from './vulnerabilites.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SharedModule, VulnerabilitesRoutingModule],
  declarations: [VulnerabilitesComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class VulnerabilitesModule {}
