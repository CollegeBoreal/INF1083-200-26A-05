import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { DepensesRoutingModule } from './depenses-routing.module'
import { DepensesComponent } from './depenses.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, DepensesRoutingModule],
  declarations: [DepensesComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class DepensesModule {}
