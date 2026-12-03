import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forbidden',
  imports: [RouterLink],
  template: `
    <main class="forbidden">
      <h1>Forbidden</h1>
      <p>You do not have permission to access this resource.</p>
      <p>Contact an administrator if you believe this is an error.</p>
      <div class="forbidden__actions">
        <a routerLink="/">Go to home</a>
        <a routerLink="/entry">View drug inventory</a>
      </div>
    </main>
  `,
  styles: `
    .forbidden {
      max-width: 36rem;
      margin: 3rem auto;
      padding: 2rem;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      text-align: center;
    }

    .forbidden__actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .forbidden__actions a {
      padding: .75rem 1rem;
      border-radius: 8px;
      background: #2563eb;
      color: white;
      text-decoration: none;
    }

    .forbidden__actions a:focus-visible {
      outline: 3px solid #1e40af;
      outline-offset: 3px;
    }
  `,
})
export class ForbiddenComponent {}
