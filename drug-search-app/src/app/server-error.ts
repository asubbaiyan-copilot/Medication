import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-server-error',
  imports: [RouterLink],
  template: `
    <main class="server-error">
      <h1>Server error</h1>
      <p>An unexpected server error occurred.</p>
      <p>Please try again later.</p>
      <div class="server-error__actions">
        <a routerLink="/">Go to home</a>
        <a routerLink="/entry">View drug inventory</a>
      </div>
    </main>
  `,
  styles: `
    .server-error {
      max-width: 36rem;
      margin: 3rem auto;
      padding: 2rem;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      text-align: center;
    }

    .server-error__actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .server-error__actions a {
      padding: .75rem 1rem;
      border-radius: 8px;
      background: #2563eb;
      color: white;
      text-decoration: none;
    }

    .server-error__actions a:focus-visible {
      outline: 3px solid #1e40af;
      outline-offset: 3px;
    }
  `,
})
export class ServerErrorComponent {}
