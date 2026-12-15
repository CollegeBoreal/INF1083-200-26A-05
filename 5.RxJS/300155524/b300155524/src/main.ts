import { provideHttpClient } from '@angular/common/http';
import {
  bootstrapApplication,
  runNativeScriptAngularApp,
} from '@nativescript/angular';
import { AppComponent } from './app/app.component';

runNativeScriptAngularApp({
  appModuleBootstrap: () => {
    return bootstrapApplication(AppComponent, {
      providers: [
        provideHttpClient(),
      ],
    });
  },
});
