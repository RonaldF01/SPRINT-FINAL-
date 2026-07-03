import { Routes } from '@angular/router';

import { Login } from './component/pages/login/login';
import { Home } from './component/pages/home/home';
import { Dashboard } from './component/pages/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

 {
  path: 'home',
  component: Home,
  canActivate: [authGuard]
 },

 {
  path: 'dashboard',
  component: Dashboard,
  canActivate: [authGuard]
 }

];