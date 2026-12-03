import { Routes } from '@angular/router';
import { adminMatchGuard } from './admin-match-guard';

const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    canMatch: [adminMatchGuard],
    loadComponent: () =>
      import('./admin-dashboard/admin-dashboard')
        .then(m => m.AdminDashboard)
  },
  {
    path: '',
    loadComponent: () =>
      import('./regular-dashboard/regular-dashboard')
        .then(m => m.RegularDashboard)
  }
];
const ERROR_ROUTES: Routes = [
  {
    path: 'forbidden',
    loadComponent: () =>
      import('./forbidden')
        .then(m => m.ForbiddenComponent)
  },
  {
    path: 'server-error',
    loadComponent: () =>
      import('./server-error')
        .then(m => m.ServerErrorComponent)
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./unauthorized')
        .then(m => m.UnauthorizedComponent)
  }
];

export { DASHBOARD_ROUTES, ERROR_ROUTES };