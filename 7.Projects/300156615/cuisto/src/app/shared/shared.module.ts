import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular'

import { RecipeCardComponent } from './recipe-card/recipe-card.component'
import { RecipeDetailComponent } from './recipe-detail/recipe-detail.component'

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptRouterModule],
  declarations: [RecipeCardComponent, RecipeDetailComponent],
  exports: [RecipeCardComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SharedModule {}
