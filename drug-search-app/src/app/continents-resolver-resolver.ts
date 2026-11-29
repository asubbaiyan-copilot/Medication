import { ResolveFn } from '@angular/router';
import { PharmacyServices } from './features/pharmacys/services/pharmacy-services';
import { inject } from '@angular/core/primitives/di';
import { Continent } from './features/pharmacys/domain/continent';

export const continentsResolverResolver: ResolveFn<readonly Continent[]> = (route, state) => {
  const pharmacyService = inject(PharmacyServices);
  return pharmacyService.getContinents();
};
