import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoadingService } from '../../services/loadingService';
import { delay, finalize } from 'rxjs';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  
  const loadingService = inject(LoadingService);
  loadingService.setLoading(true);
  console.log('Starting loading');
  
  return next(req).pipe(
    delay(2000),
    
    finalize(() => {
      console.log('Finishing loading');
      loadingService.hideLoading();
      console.log('Loading finished');
    })
  );
};
