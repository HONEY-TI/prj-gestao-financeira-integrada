import { Injectable, inject } from "@angular/core";
import { CanActivate, Router, UrlTree } from "@angular/router";
import { AuthServiceBase } from "../app/services/auth/auth.abstract.service";
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class AuthGuard implements CanActivate {
  protected authService: AuthServiceBase = inject(AuthServiceBase);
  private router: Router = inject(Router);

  constructor() { }

  canActivate(): boolean | Observable<boolean | UrlTree> {
    if (this.authService.isAuthenticated()) {
      return true;
    }

    return this.authService.autoLogin().pipe(
      map(() => this.authService.isAuthenticated()
        ? true
        : this.router.createUrlTree(['/login'])),
    );
  }
}
