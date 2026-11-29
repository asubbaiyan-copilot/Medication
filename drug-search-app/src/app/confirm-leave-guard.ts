import { CanDeactivateFn } from '@angular/router';

export const confirmLeaveGuard: CanDeactivateFn<unknown> = (component, currentRoute, currentState, nextState) => {
  return confirm('Do you really want to navigate away? from this page {' + currentRoute.routeConfig?.path + '}');
};