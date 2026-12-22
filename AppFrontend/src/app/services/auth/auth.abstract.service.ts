import { inject, Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, catchError, defer, finalize, Observable, of, shareReplay, switchMap } from 'rxjs';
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
  public acessoService: AcessoService = inject(AcessoService);
  private themeService: ThemeService = inject(ThemeService);
  private autoLogin$?: Observable<void>;

  constructor() {
    const token = this.tokenStorage.getAccessToken();
    if (token && !this.isTokenExpired(token)) {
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

  autoLogin(): Observable<void> {
    if (!this.autoLogin$) {
      this.autoLogin$ = defer(() => this.restoreSession()).pipe(
        shareReplay({ bufferSize: 1, refCount: false }),
        finalize(() => this.autoLogin$ = undefined),
      );
    }

    return this.autoLogin$;
  }

  private restoreSession(): Observable<void> {
    const accessToken = this.tokenStorage.getAccessToken();
    if (accessToken && !this.isTokenExpired(accessToken)) {
      this.accessTokenSubject.next(accessToken);
      this.isAuthenticated$.next(true);
      return of(undefined);
    }

    // O access token expirado não deve ser reutilizado, mas o refresh token
    // permanece disponível para obter uma nova sessão.
    if (accessToken) this.accessTokenSubject.next(undefined);

    const refreshToken = this.tokenStorage.getRefreshToken();
    if (!refreshToken) {
      this.clearSession();
      return of(undefined);
    }

    return this.acessoService.refreshToken(refreshToken).pipe(
      switchMap((result: IAuth) => {
        if (!result.authenticated || !result.accessToken || !result.refreshToken) {
          throw new Error('Refresh token não renovou a sessão.');
        }

        this.tokenStorage.saveAccessToken(result.accessToken);
        this.tokenStorage.saveRefreshToken(result.refreshToken);
        this.accessTokenSubject.next(result.accessToken);
        this.isAuthenticated$.next(true);
        this.themeService.refreshAccountTheme();
        return of(undefined);
      }),
      catchError((error: unknown) => {
        // A connectivity failure must not invalidate a session that may still be
        // restored when the API becomes available again. The interceptor keeps
        // this error as an HttpErrorResponse with status 0.
        if (error instanceof HttpErrorResponse && error.status === 0) {
          this.isAuthenticated$.next(false);
          return of(undefined);
        }

        this.clearSession();
        return of(undefined);
      }),
    );
  }

  private isTokenExpired(token: string): boolean {
    // A API normalmente emite JWT, mas o cliente também pode receber um
    // token opaco de um provedor externo. Nesse caso, a validade é confirmada
    // pelo servidor quando a requisição é feita; o guard não deve bloquear a
    // navegação apenas por não conseguir ler um `exp` localmente.
    if (token.split('.').length !== 3) {
      return false;
    }

    try {
      const payload = token.split('.')[1];
      const claims = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
      return typeof claims.exp === 'number' && claims.exp * 1000 <= Date.now();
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
    return !!token && !this.isTokenExpired(token);
  }
}
