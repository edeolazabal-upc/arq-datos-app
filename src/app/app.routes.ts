import { Routes } from '@angular/router';
import { LandingPageComponent } from './component/landing-page/landing-page.component';
import { RegistroComponent } from './component/registro/registro.component';
import { ListadoComponent } from './component/listado/listado.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: LandingPageComponent },
  { path: 'listado', component: ListadoComponent },
  { path: 'registro', component: RegistroComponent },
];
