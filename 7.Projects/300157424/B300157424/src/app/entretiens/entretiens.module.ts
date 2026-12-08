import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { EntretiensRoutingModule } from './entretiens-routing.module'
import { EntretiensComponent } from './entretiens.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, EntretiensRoutingModule],
  declarations: [EntretiensComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class EntretiensModule {}
