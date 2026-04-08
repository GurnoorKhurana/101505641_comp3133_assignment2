import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./components/signup/signup').then(m => m.SignupComponent)
  },
  {
    path: 'employees',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./components/employee-list/employee-list').then(m => m.EmployeeListComponent)
      },
      {
        path: 'add',
        loadComponent: () => import('./components/employee-add/employee-add').then(m => m.EmployeeAddComponent)
      },
      {
        path: 'search',
        loadComponent: () => import('./components/employee-search/employee-search').then(m => m.EmployeeSearchComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
