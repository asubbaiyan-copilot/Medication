import { Routes } from '@angular/router';
import { adminMatchGuard } from './admin-match-guard';

const DRUG_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/drugs/presentation/drugs')
        .then(m => m.DrugsComponent)
  },
  {
    path: 'entry/:id',
    loadComponent: () =>
      import('./features/drug-entry/presentation/drug-entry')
        .then(m => m.DrugEntryComponent)
  }
];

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

export { DRUG_ROUTES, DASHBOARD_ROUTES, ERROR_ROUTES };