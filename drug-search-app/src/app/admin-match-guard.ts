
import { CanMatchFn } from '@angular/router';
import { inject } from '@angular/core/primitives/di';
import { Auth } from './auth';

export const adminMatchGuard: CanMatchFn = (route, state) => {
  const auth = inject(Auth);
  return auth.isAdmin(); // Access the signal directly, no need to call it as a function
};
