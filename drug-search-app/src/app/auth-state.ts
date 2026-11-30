import { Injectable, Service,  signal, inject } from '@angular/core';
import { Auth } from './auth';

@Service()
export class AuthState {
  private readonly loginState = signal(false);
  readonly loggedIn = this.loginState.asReadonly();
  readonly authservices = inject(Auth); 


  setLoggedIn(loggedIn: boolean): void {
    this.loginState.set(loggedIn);
    this.authservices.setAdmin(loggedIn);
  }

  toggleLogin(): void {
    this.loginState.update(loggedIn => !loggedIn);
    this.authservices.toggleAdmin();
  }
}
