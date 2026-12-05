import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { withInterceptorsFromDi } from '@angular/common/http'
import { NativeScriptModule, provideNativeScriptHttpClient } from '@nativescript/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'

@NgModule({
  bootstrap: [AppComponent],
  imports: [NativeScriptModule, AppRoutingModule],
  declarations: [AppComponent],
  // 🅳️ HttpClient pour toute l'application
  // (NativeScript 9 / Angular 22 : remplace NativeScriptHttpClientModule)
  providers: [provideNativeScriptHttpClient(withInterceptorsFromDi())],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
