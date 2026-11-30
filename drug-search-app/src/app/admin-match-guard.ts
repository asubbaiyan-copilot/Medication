
import { CanMatchFn } from '@angular/router';
import { AuthState } from './auth-state';
import { inject } from '@angular/core/primitives/di';

export const adminMatchGuard: CanMatchFn = (route, state) => {
   const active:boolean = inject(AuthState).loggedIn();
   console.log('Admin match guard active:', active);
  return active;
};
