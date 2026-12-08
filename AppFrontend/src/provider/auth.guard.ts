import { Injectable, inject } from "@angular/core";
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { AuthServiceBase } from "../app/services/auth/auth.abstract.service";

@Injectable({ providedIn: 'root' })

export class AuthGuard implements CanActivate {
  protected authService: AuthServiceBase = inject(AuthServiceBase);
  private router: Router = inject(Router);

  constructor() { }

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.authService.isAuthenticated()) {
      return true;
    }
    this.router.navigate(['/']);
    return false;
  }
}
