import type { HttpInterceptor, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/authjwt';
import { catchError } from 'rxjs/internal/operators/catchError';
import { throwError } from 'rxjs/internal/observable/throwError';
import { NotificationService } from './core/services/notification';
import { APP_CONFIG } from './app-config.token';
 
export const logInterceptor: HttpInterceptorFn = (req,next ) => {
     const authJwtService = inject(AuthService);
     const router = inject(Router);
     const notificationService = inject(NotificationService);
     const config = inject(APP_CONFIG);
     
     const token = authJwtService.getToken();
  
  console.log('INTERCEPTOR URL:', req.url);
  console.log('INTERCEPTOR TOKEN:', token);

  const requiresBearerToken = config.protectedApiEndpoints.some(endpoint =>
    req.url.startsWith(`${config.apiBaseUrl}/${endpoint}`)
  );
  console.log('Requires Bearer Token:', requiresBearerToken);

  if (!token || !requiresBearerToken) {
    console.log('No token or bearer authentication not required, passing through');
    return next(req);
  }

  console.log('Adding Authorization header with token');
  
  const authRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authRequest).pipe(
    catchError((error) => {
      switch (error.status) {
         case 0:
        console.error(
          'API unavailable or network error:',
          error
        );

        notificationService.error(
          'Unable to connect to the server. Please check that the API is running.'
        );
        break;
        case 400:
          console.error('Bad request error:', error);
          notificationService.error('Bad request.');
          break;
        case 401:
          console.error('Unauthorized error:', error);
          authJwtService.logout();
          // Optionally, redirect to login page or show a message to the user
          // For example, you could navigate to the login page:
          router.navigate(['error/unauthorized']);
          notificationService.error('Unauthorized access. Please log in.');
          break;
        case 404:
          console.error('Not found error:', error);
          notificationService.error('Resource not found.');
          router.navigate(['error/not-found']);
          break;
        case 403:
          console.error('Forbidden error:', error);
          notificationService.error('Forbidden access.');
          router.navigate(['error/forbidden']);
          break;
        case 500:
          router.navigate(['error/server-error']);
          notificationService.error('Internal server error.');
          console.error('Internal server error:', error);
          break;
        default:
          notificationService.error('An error occurred.');
          console.error('HTTP error:', error,error.status);
      }

      return throwError(() => error);
       
    })
  );
};