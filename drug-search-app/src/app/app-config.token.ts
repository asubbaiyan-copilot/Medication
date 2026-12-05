import { InjectionToken } from '@angular/core';
import { environment } from '../environments/environment';

export interface AppConfig {
  apiBaseUrl: string;
  protectedApiEndpoints: readonly string[];
}

// you need, factory if it calculation like dynamically generating the config based on environment or other conditions
// otherwise use can usevalue provider instead of factory
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG', {
  providedIn: 'root',
  factory: () => ({
    apiBaseUrl: environment.apiBaseUrl,
    protectedApiEndpoints: environment.protectedApiEndpoints,
  }),
});