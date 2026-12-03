import { inject, Service, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { NotificationService } from '../core/services/notification';

interface LoginResponse {
  token: string;
}

@Service()
export class AuthService {

  private readonly http = inject(HttpClient);
  private readonly notificationService = inject(NotificationService);

  private readonly apiUrl = 'http://localhost:5088/api';
  private readonly tokenKey = 'access_token';

  readonly isLoggedIn = signal(
    !!localStorage.getItem(this.tokenKey)
  );

  login(username: string, password: string) {

    return this.http
      .post<LoginResponse>(
        `${this.apiUrl}/auth/login`,
        {
          username,
          password
        }
      )
      .pipe(
        tap({
          next: response => {
            localStorage.setItem(
              this.tokenKey,
              response.token
            );

            this.isLoggedIn.set(true);
          },
          error: error => {
            console.error('Login failed', error);
            this.notificationService.error(
              'Login failed. Please check your credentials and try again.'
            );
          }
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isLoggedIn.set(false);
    console.log('User logged out');
    console.log('Logged out');
    console.log('Token:', localStorage.getItem(this.tokenKey));
    console.log('isLoggedIn:', this.isLoggedIn())
  }
}