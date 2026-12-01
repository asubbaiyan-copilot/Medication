import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/authjwt';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login-component.html'
})
export class LoginComponent {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  username = '';
  password = '';

  login(): void {

    this.authService
      .login(this.username, this.password)
      .subscribe({
        next: () => {

          const returnUrl =
            this.route.snapshot.queryParamMap.get('returnUrl')
            ?? '/drugs';

          this.router.navigateByUrl(returnUrl);
        },

        error: error => {
          console.error('Login failed', error);
        }
      });
  }
}