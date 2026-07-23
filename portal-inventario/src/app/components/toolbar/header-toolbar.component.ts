import {Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { DrawerService } from '../../services/drawer.service';
import { AuthService } from '../../services/auth.service';


/**
 * @title Header Toolbar
 */
@Component({
  selector: 'header-toolbar-component',
  templateUrl: 'header-toolbar.component.html',
  styleUrl: 'header-toolbar.component.scss',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
})
export class HeaderToolbarComponent {
    constructor(public auth: AuthService, private drawerService: DrawerService) {}

    logout() {
        this.auth.logout();
    }

    onClick(): void {
        this.drawerService.toggleDrawer();
    }
}
