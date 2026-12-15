import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { DateFrPipe } from './date-fr.pipe'
import { DetailComponent } from './detail.component'
import { VulnItemComponent } from './vuln-item.component'

/** Components shared by every tab: list row, detail page and French date pipe. */
@NgModule({
  imports: [NativeScriptCommonModule],
  declarations: [DateFrPipe, VulnItemComponent, DetailComponent],
  exports: [DateFrPipe, VulnItemComponent, DetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SharedModule {}
