import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import {
  bootstrapApplication,
  provideNativeScriptRouter,
  runNativeScriptAngularApp,
} from '@nativescript/angular';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

runNativeScriptAngularApp({
  appModuleBootstrap: () => {
    return bootstrapApplication(AppComponent, {
      providers: [
        provideNativeScriptRouter(routes),
        provideRouter(routes),
        provideHttpClient(),
      ],
    });
  },
});
