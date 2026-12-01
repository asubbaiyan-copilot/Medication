import type { HttpInterceptor, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthjwtService } from './services/authjwt';
 
export const logInterceptor: HttpInterceptorFn = (req,next ) => {
     const authJwtService = inject(AuthjwtService);

  const token = authJwtService.getToken();

  const isDrugsApi =
    req.url.startsWith('http://localhost:5088/api/drugs');

  if (!token || !isDrugsApi) {
    return next(req);
  }

  const authRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authRequest);
};