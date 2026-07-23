import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/components/drawer/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient()
  ]
}).catch(err => console.error(err));


/*
import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import { HeaderToolbarComponent } from './app/components/toolbar/header-toolbar.component';
import { ContentSidenavComponent } from './app/components/sidenav/content-sidenav.component';
import { AppComponent } from './app/app.component';

@Component({
  selector: 'app-root',
  imports: [ MatSlideToggle, HeaderToolbarComponent, ContentSidenavComponent],
  template: `<header-toolbar-component></header-toolbar-component>
  <content-sidenav-component></content-sidenav-component>`,
})
export class Playground {}
*/

//bootstrapApplication(AppComponent);
