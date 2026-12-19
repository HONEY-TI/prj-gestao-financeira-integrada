import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, firstValueFrom, finalize, Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { TokenStorageService } from './token/token.storage.service';
import { IAuth } from '../../model';
import { HttpClient } from '@angular/common/http';
import { AcessoService } from '../acesso/acesso.service';
import { ThemeService } from '../../core/ui/theme/theme.service';

@Injectable({ providedIn: 'root' })

export abstract class AuthServiceBase {
  public accessTokenSubject = new BehaviorSubject<string | undefined>(undefined);
  isAuthenticated$ = new BehaviorSubject<boolean>(false);
  protected route: string = 'api/Acesso'
  protected httpClient: HttpClient = inject(HttpClient);
  protected tokenStorage: TokenStorageService = inject(TokenStorageService);
  private router: Router = inject(Router);
  public acessoService: AcessoService = inject(AcessoService);
  private themeService: ThemeService = inject(ThemeService);

  constructor() {
    const token = this.tokenStorage.getAccessToken();
    if (token) {
      this.accessTokenSubject.next(token);
      this.isAuthenticated$.next(true);
    } else {
      this.accessTokenSubject.next(undefined);
      this.isAuthenticated$.next(false);
    }
  }

  get accessToken$(): Observable<string | undefined> {
    return this.accessTokenSubject.asObservable();
  }

  login(auth: IAuth): void {
    if (!auth.authenticated || !auth.accessToken || !auth.refreshToken) {
      this.clearSession();
      return;
    }

    // Remove qualquer par anterior antes de armazenar a sessão recém-emitida.
    // A revogação efetiva do refresh token anterior ocorre no backend.
    this.tokenStorage.clear();
    this.tokenStorage.saveAccessToken(auth.accessToken);
    this.tokenStorage.saveRefreshToken(auth.refreshToken);
    this.accessTokenSubject.next(auth.accessToken);
    this.isAuthenticated$.next(true);
    this.themeService.refreshAccountTheme();
  }

  async autoLogin(): Promise<void> {
    const accessToken = this.tokenStorage.getAccessToken();
    if (accessToken && !this.isTokenExpired(accessToken)) {
      this.accessTokenSubject.next(accessToken);
      this.isAuthenticated$.next(true);
      this.router.navigate(['/dashboard']);
      return;
    }

    // O access token expirado não deve ser reutilizado, mas o refresh token
    // permanece disponível para obter uma nova sessão.
    if (accessToken) {
      localStorage.removeItem('@access-token');
      this.accessTokenSubject.next(undefined);
    }

    const refreshToken = this.tokenStorage.getRefreshToken();
    if (!refreshToken) {
      this.logout().subscribe();

      return;
    }

    try {
      const result: IAuth = await firstValueFrom(this.acessoService.refreshToken(refreshToken));

      if (!result.authenticated || !result.accessToken || !result.refreshToken) {
        throw new Error('Refresh token não renovou a sessão.');
      }

      if (result.accessToken) this.tokenStorage.saveAccessToken(result.accessToken);
      if (result.refreshToken) this.tokenStorage.saveRefreshToken(result.refreshToken);

      this.accessTokenSubject.next(result.accessToken);
      this.isAuthenticated$.next(true);
      this.themeService.refreshAccountTheme();
      this.router.navigate(['/dashboard']);
    } catch {
      this.clearSession();
      this.router.navigate(['/']);
    }
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = token.split('.')[1];
      const claims = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
      return typeof claims.exp !== 'number' || claims.exp * 1000 <= Date.now();
    } catch {
      return true;
    }
  }

  logout(): Observable<void> {
    const accessToken = this.tokenStorage.getAccessToken();

    if (accessToken && this.acessoService?.revokeToken) {
      return this.acessoService
        .revokeToken()
        .pipe(
          catchError(() => of(undefined)),
          finalize(() => this.clearSession()),
        );
    }

    this.clearSession();
    return of(undefined);
  }

  private clearSession(): void {
    this.accessTokenSubject.next(undefined);
    this.isAuthenticated$.next(false);
    this.tokenStorage.clear();
  }

  isAuthenticated(): boolean {
    const token = this.accessTokenSubject.getValue() ?? this.tokenStorage.getAccessToken();
    return !!token;
  }
}
