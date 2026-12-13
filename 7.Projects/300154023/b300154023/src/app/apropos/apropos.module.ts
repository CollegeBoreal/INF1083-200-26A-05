import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { SharedModule } from '../shared/shared.module'
import { AproposRoutingModule } from './apropos-routing.module'
import { AproposComponent } from './apropos.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SharedModule, AproposRoutingModule],
  declarations: [AproposComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AproposModule {}
