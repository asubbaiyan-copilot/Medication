import { Routes } from '@angular/router';

// Routes related to drug features
// Global variable containing all drug-related routes
export const DRUG_ROUTES: Routes = [

  {
    path: 'drugs',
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