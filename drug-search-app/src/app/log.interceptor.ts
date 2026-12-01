import type { HttpInterceptor, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './services/authjwt';
 
export const logInterceptor: HttpInterceptorFn = (req,next ) => {
     const authJwtService = inject(AuthService);

  const token = authJwtService.getToken();
  
  console.log('INTERCEPTOR URL:', req.url);
  console.log('INTERCEPTOR TOKEN:', token);

  const isDrugsApi =
    req.url.startsWith('http://localhost:5088/api/drugs');

  if (!token || !isDrugsApi) {
    console.log('No token or not a drugs API request, passing through');
    return next(req);
  }

  console.log('Adding Authorization header with token');
  
  const authRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authRequest);
};