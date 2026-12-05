import { computed, Service, signal } from '@angular/core';

@Service()
export class LoadingService {

  readonly isLoading =  computed(() => this.activeRequests() > 0);
   private readonly activeRequests = signal(0);

  setLoading(loading: boolean) {
    this.activeRequests.update(count => count + 1);
    console.log(
      'Request started. Active requests:',
      this.activeRequests()
    );
  }

  getLoading() {
    console.log('Getting loading state:', this.isLoading());
    return this.isLoading();
  }
  hideLoading() {
    this.activeRequests.update(count => Math.max(0, count - 1));
     console.log(
      'Request finished. Active requests:',
      this.activeRequests()
    );
  }
}
