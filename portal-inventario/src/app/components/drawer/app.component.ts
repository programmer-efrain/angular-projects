import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { NgIf } from '@angular/common';
import { HeaderToolbarComponent } from '../toolbar/header-toolbar.component';
import { AuthService } from '../../services/auth.service';
import { LoginComponent } from '../../auth/login/login.component';
import { DrawerService } from '../../services/drawer.service';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [
    RouterOutlet,
    RouterLink,
    MatSidenavModule,
    MatButtonModule,
    NgIf,
    LoginComponent,
    HeaderToolbarComponent,
    MatIconModule
  ],
})
export class AppComponent implements OnInit {
  @ViewChild('drawer') drawer: any;

  constructor(public auth: AuthService, private drawerService: DrawerService) {}

  logout() {
    this.auth.logout();
  }

  ngOnInit(): void {
   this.drawerService.toggle$.subscribe(() => {
     this.drawer.toggle();
   });
 }

}
