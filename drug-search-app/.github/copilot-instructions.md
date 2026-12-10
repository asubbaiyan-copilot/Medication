# Copilot instructions

## Commands

Run these commands from `drug-search-app/`:

```bash
npm install
npm start                         # Angular dev server at http://localhost:4200/
npm run build                     # production SSR/browser build in dist/
npm run watch                     # development build in watch mode
npm test                          # Vitest tests through the Angular CLI
npx ng test --include src/app/features/drug-entry/domain/drug-rules.spec.ts
                                  # run one spec file
npm run serve:ssr:drug-search-app # serve the built SSR application
```

There is no lint script in `package.json`. Tests use Vitest globals and Angular's `TestBed`; specs are colocated with the implementation.

## Architecture

- This is a standalone Angular 22 application with server-side rendering and client hydration. Browser bootstrap is in `src/main.ts`; the Express SSR entry and fallback handler are in `src/server.ts`.
- `src/app/app.routes.ts` is the main route table. Routes lazy-load standalone components, while `src/app/drug.routes.ts` contains the dashboard and error child route sets. Authentication, role matching, data resolution, and unsaved-change behavior are implemented as functional guards/resolvers.
- The main domain areas are under `src/app/features/`: `drug-entry` follows application-port/domain/infrastructure/presentation boundaries, and `pharmacys` contains repository ports, domain models, service implementations, and presentation components.
- HTTP repository classes adapt the API to abstract repository/service contracts. Concrete implementations are wired centrally in `src/app/app.config.ts`; use those injected abstractions in components and state rather than constructing HTTP clients directly.
- `DrugEntryStore` and the pharmacy services expose Angular signals for local read state. Repository methods retain the existing mix of `Promise` for aggregate loads and RxJS `Observable` for HTTP/stream operations.
- Runtime API settings come from `src/environments/environment.ts` or the development replacement and are exposed through the `APP_CONFIG` injection token. Use `APP_CONFIG` for API base URLs instead of importing environment values in feature code.
- `src/app/services/authjwt.ts` owns the persisted `access_token` login state used by `authGuard`; `Auth`/`AuthState` are separate signal-based demo/admin state services used by dashboard behavior. Do not conflate these authentication mechanisms without tracing their guards and consumers.

## Repository conventions

- Keep each standalone component's TypeScript, template, stylesheet, and spec together in its feature/component directory. Follow the existing filename style (`*.ts`, `*.html`, `*.css`, `*.spec.ts`) rather than introducing Angular-generated suffix variants.
- Preserve the feature layering: domain rules and models should remain framework-independent where possible; application ports define contracts; infrastructure performs HTTP work; presentation components consume stores/services.
- Define repository/service contracts as abstract classes or injection-token interfaces, provide concrete HTTP adapters in `app.config.ts`, and replace those providers with `useValue` fakes in unit tests.
- Prefer immutable signal updates (`set`, `update`, array copies) and expose read-only signals. Keep API failures explicit through the existing `loadError`/notification patterns and console logging; do not silently turn failed feature loads into successful data.
- Use route-level lazy loading for application screens and preserve existing guard/resolver placement when changing navigation. Routes that need auth should use `authGuard`; admin dashboard selection uses `adminMatchGuard`.
- Keep API paths and response shapes aligned with the repository adapters and `db.json`/backend contract. Encode route-derived identifiers before using them in HTTP URLs, as the continent repository does.
- TypeScript compilation is configured with strict injection parameters and strict input access modifiers; retain explicit types for injected contracts, signals, and repository responses.
