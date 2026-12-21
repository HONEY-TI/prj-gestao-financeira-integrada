import { Injectable, inject } from "@angular/core";
import { CanActivate, Router } from "@angular/router";
import { AuthServiceBase } from "../app/services/auth/auth.abstract.service";

@Injectable({ providedIn: 'root' })

export class AuthGuard implements CanActivate {
  protected authService: AuthServiceBase = inject(AuthServiceBase);
  private router: Router = inject(Router);

  constructor() { }

  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}
