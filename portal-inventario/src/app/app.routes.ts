import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { ActivoTecnologicoComponent } from './activostecnologicos/lista/activotecnologico-list.component';
import { CategoriaListComponent } from './categorias/categoria-list.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'inventarios', component: ActivoTecnologicoComponent, canActivate: [AuthGuard] },
  { path: 'categorias', component: CategoriaListComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', component: PageNotFoundComponent }
];
