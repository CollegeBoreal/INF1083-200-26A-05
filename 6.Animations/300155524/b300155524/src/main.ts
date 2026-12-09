import { provideHttpClient } from '@angular/common/http';
import {
  bootstrapApplication,
  runNativeScriptAngularApp,
} from '@nativescript/angular';
import { HomeComponent } from './app/home.component';

runNativeScriptAngularApp({
  appModuleBootstrap: () => {
    return bootstrapApplication(HomeComponent, {
      providers: [provideHttpClient()],
    });
  },
});
