import { Routes } from '@angular/router';
import { ViewPharmacySearchComponent } from './view-pharmacy-search-component/view-pharmacy-search-component';
import { authGuard } from './auth-guard';
import { confirmLeaveGuard } from './confirm-leave-guard'; 
import { continentsResolverResolver } from './continents-resolver-resolver';
import { countriesResolver } from './countries-resolver';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Home',
    loadComponent: () => import('./home').then(m => m.HomeComponent)
  },
  {
    path: 'home',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'medications',
    redirectTo: 'drugs',
    pathMatch: 'full'
  },
  {
    path: 'login',
    title: 'Login',
    loadComponent: () => import('./login-component/login-component').then(m => m.LoginComponent)
  },
  {
    path: 'drugs',
    title: 'Drugs',
    canActivate: [authGuard],
    loadComponent: () => import('./features/drugs/presentation/drugs').then(m => m.DrugsComponent)
  },
  {
    path: 'entry',
    canActivate: [authGuard],
    loadComponent: () => import('./features/drug-entry/presentation/drug-entry').then(m => m.DrugEntryComponent)
  },
  {
    path: 'entry/:id',
    canActivate: [authGuard],
    runGuardsAndResolvers: 'always',
    loadComponent: () => import('./features/drug-entry/presentation/drug-entry').then(m => m.DrugEntryComponent)
  },
  {
    path: 'error',
    loadChildren: () => import('./drug.routes').then(m => m.ERROR_ROUTES)
  },
  {
    path: 'pharmacies',
    title: 'Pharmacies',
    loadComponent: () => import('./features/pharmacys/presentation/pharmacies/pharmacies').then(m => m.Pharmacies)
  } ,
  {
    path: 'template-form',
    title: 'Template Form',
    loadComponent: () => import('./template-form/template-form').then(m => m.TemplateForm)
  },
  {
    path: 'reactive-form',
    title: 'Reactive Form',
    loadComponent: () => import('./reactive-form/reactive-form').then(m => m.ReactiveForm)
  },
  {
    path: 'pharmacy-search/:id',
    component: ViewPharmacySearchComponent
  },
  {
    path: 'material-form',
    title: 'Material Form',
    loadComponent: () => import('./view-material-form/view-material-form').then(m => m.ViewMaterialForm)
  },
  {
    path: 'view-page',
    title: 'View Page',
    loadComponent: () => import('./view-page/view-page').then(m => m.ViewPage)
  },
  {
    path: 'continents',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    canDeactivate: [authGuard],
    resolve: {
      continents: continentsResolverResolver
    },
    title: 'Continents',
    loadComponent: () => import('./view-continent/view-continent').then(m => m.ViewContinent),
    children: [
      {
        path: ':continentId',
        resolve: {
          countries: countriesResolver
        },
        canDeactivate: [confirmLeaveGuard],
        title: 'Countries',
        loadComponent: () => import('./view-continent/view-countries/view-countries').then(m => m.ViewCountries)
      }
    ]
  },
  
  {
    path: 'drug-management',
    title: 'Manage Drugs',
    loadComponent: () => import('./admin-dashboard/admin-dashboard').then(m => m.AdminDashboard)
  },  
  {
    path: 'drug-listing',
    title: 'Drug Listing',
    loadChildren: () => import('./drug.routes').then(m => m.DASHBOARD_ROUTES)
  },
  {
    path: 'statelearn',
    title: 'State Learn',
    loadComponent: () => import('./state-learn/state-learn').then(m => m.StateLearn)
  },
    {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then(m => m.NotFoundComponent)
  }
];
