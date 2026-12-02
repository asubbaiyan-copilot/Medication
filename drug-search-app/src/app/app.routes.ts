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
    path: 'entry',
    loadComponent: () => import('./features/drug-entry/presentation/drug-entry').then(m => m.DrugEntryComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./login-component/login-component').then(m => m.LoginComponent)
  },
  {
    path: 'drugs',
    canActivate: [authGuard],
    loadChildren: () => import('./drug.routes').then(m => m.DRUG_ROUTES)
  },
  {
    path: 'unauthorized',
    loadComponent: () => import('./unauthorized').then(m => m.UnauthorizedComponent)
  },
  {
    path: 'pharmacies',
    loadComponent: () => import('./features/pharmacys/presentation/pharmacies/pharmacies').then(m => m.Pharmacies)
  } ,
  {
    path: 'template-form',
    loadComponent: () => import('./template-form/template-form').then(m => m.TemplateForm)
  },
  {
    path: 'reactive-form',
    loadComponent: () => import('./reactive-form/reactive-form').then(m => m.ReactiveForm)
  },
  {
    path: 'pharmacy-search/:id',
    component: ViewPharmacySearchComponent
  },
  {
    path: 'material-form',
    loadComponent: () => import('./view-material-form/view-material-form').then(m => m.ViewMaterialForm)
  },
  {
    path: 'view-page',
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
    loadComponent: () => import('./view-continent/view-continent').then(m => m.ViewContinent),
    children: [
      {
        path: ':continentId',
        resolve: {
          countries: countriesResolver
        },
        canDeactivate: [confirmLeaveGuard],
        loadComponent: () => import('./view-continent/view-countries/view-countries').then(m => m.ViewCountries)
      }
    ]
  },
  
  {
    path: 'view-menu',
    loadComponent: () => import('./view-menu/view-menu').then(m => m.ViewMenu)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./drug.routes').then(m => m.DASHBOARD_ROUTES)
  },
    {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then(m => m.NotFoundComponent)
  }
];
