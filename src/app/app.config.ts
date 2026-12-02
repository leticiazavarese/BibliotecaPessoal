import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideToastr } from '@sunilsolankiji/perfectui/toastr';
export const appConfig: ApplicationConfig = {
  providers: [
    provideToastr({
      position: 'top-right',
      duration: 5000
    }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
    
  ]


};
