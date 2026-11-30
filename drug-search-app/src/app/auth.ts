import { Service, Signal, signal } from '@angular/core';


// Authentication service to manage user login state and roles
// @injectable is old 
// Use @Service() instead for Angular's new DI system
@Service()
export class Auth {
 
     private readonly _isAdmin = signal(false);
    readonly isAdmin = this._isAdmin.asReadonly();

    setAdmin(value: boolean) : void {
        this._isAdmin.set(value);
    }
    toggleAdmin(): void { 
        this._isAdmin.update(value => !value);
    }
}
