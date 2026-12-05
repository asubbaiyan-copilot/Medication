import { Service, signal } from '@angular/core';

@Service()
export class LoadingService {

  readonly isLoading = signal<boolean> (false);

  setLoading(loading: boolean) {
    console.log('Setting loading to:', loading);
    this.isLoading.set(loading);
  }

  getLoading() {
    console.log('Getting loading state:', this.isLoading());
    return this.isLoading();
  }
  hideLoading() {
    console.log('Hiding loading');
    this.isLoading.set(false);
  }
}
