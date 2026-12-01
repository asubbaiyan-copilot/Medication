import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs/operators';

interface LoginResponse {
  token: string;
}
@Service()
export class AuthjwtService {

    private readonly http = inject(HttpClient);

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
        tap(response => {
          this.setToken(response.token);
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
    this.isLoggedIn.set(true);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isLoggedIn.set(false);
  }

}
