import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { SharedModule } from '../shared/shared.module'
import { TableauRoutingModule } from './tableau-routing.module'
import { TableauComponent } from './tableau.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, SharedModule, TableauRoutingModule],
  declarations: [TableauComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class TableauModule {}
