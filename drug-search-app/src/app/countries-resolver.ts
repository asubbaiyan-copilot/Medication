import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Country } from './features/pharmacys/domain/continent';
import { PharmacyServices } from './features/pharmacys/services/pharmacy-services';

export const countriesResolver: ResolveFn<readonly Country[]> = (route) => {
  console.log(`Resolving countries for continentId: ${route.paramMap.get('continentId')}`);
  return inject(PharmacyServices).getCountries(route.paramMap.get('continentId')!);
};
