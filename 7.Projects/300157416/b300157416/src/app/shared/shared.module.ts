import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'
import { RecetteDetailComponent } from './recette-detail/recette-detail.component'

@NgModule({
  imports: [NativeScriptCommonModule],
  declarations: [RecetteDetailComponent],
  exports: [RecetteDetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SharedModule {}
