import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './services/authjwt';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('GUARD RUNNING');
  console.log('URL:', state.url);
  console.log('Token:', authService.getToken());
  console.log('isLoggedIn:', authService.isLoggedIn());


  if (authService.isLoggedIn()) {
    console.log('User is logged in, allowing access');
    return true;
  }

  // If the user is not logged in, redirect to the login page 
  console.log('User is not logged in, redirecting to login');

  return router.createUrlTree(
    ['/login'],
    {
      queryParams: {
        returnUrl: state.url
      }
    }
  );
};