import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './auth/auth.guard';
import { loginAuthGuardGuard } from './auth/login-auth-guard.guard';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    { path: 'login', component: LoginComponent,canActivate: [loginAuthGuardGuard] },
    {
    path: 'admin',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./core/layout/layout.component').then(m => m.LayoutComponent),
    children: [
      {
        path: 'dashboard',
        canActivate: [AuthGuard],
        loadComponent: () =>
          import('./core/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'items',
        canActivate: [AuthGuard],
        loadComponent: () =>
          import('./core/items/items.component').then(m => m.ItemsComponent)
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
   
];
