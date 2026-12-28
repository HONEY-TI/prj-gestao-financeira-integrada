import { inject, Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, defer, finalize, Observable, of, shareReplay, switchMap } from 'rxjs';
import { TokenStorageService } from './token/token.storage.service';
import { IAuth } from '../../model';
import { HttpClient } from '@angular/common/http';
import { AcessoService } from '../acesso/acesso.service';
import { ThemeService } from '../../core/ui/theme/theme.service';
import { ImagemPerfilService } from '../imagem-perfil/imagem.perfil.service';

@Injectable({ providedIn: 'root' })

export abstract class AuthServiceBase {
  protected route: string = 'api/Acesso'
  protected httpClient: HttpClient = inject(HttpClient);
  protected tokenStorage: TokenStorageService = inject(TokenStorageService);
  public acessoService: AcessoService = inject(AcessoService);
  private themeService: ThemeService = inject(ThemeService);
  private imagemPerfilService: ImagemPerfilService = inject(ImagemPerfilService);
  private autoLogin$?: Observable<void>;
  private profileImageAccessToken: string | null = null;

  login(auth: IAuth): void {
    if (!auth.authenticated || !auth.accessToken || !auth.refreshToken) {
      this.clearSession();
      return;
    }

    // Remove qualquer par anterior antes de armazenar a sessão recém-emitida.
    // A revogação efetiva do refresh token anterior ocorre no backend.
    this.imagemPerfilService.clearImagemPerfilUsuario();
    this.profileImageAccessToken = null;
    this.tokenStorage.clear();
    this.tokenStorage.saveAccessToken(auth.accessToken);
    this.tokenStorage.saveRefreshToken(auth.refreshToken);
    this.themeService.refreshAccountTheme();
    this.loadProfileImageForSession(auth.accessToken);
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
      this.themeService.refreshAccountTheme();
      this.loadProfileImageForSession(accessToken);
      return of(undefined);
    }

    // O access token expirado não deve ser reutilizado, mas o refresh token
    // permanece disponível para obter uma nova sessão.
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

        this.login(result);
        return of(undefined);
      }),
      catchError((error: unknown) => {
        // A connectivity failure must not invalidate a session that may still be
        // restored when the API becomes available again. The interceptor keeps
        // this error as an HttpErrorResponse with status 0.
        if (error instanceof HttpErrorResponse && error.status === 0) {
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
    const refreshToken = this.tokenStorage.getRefreshToken();
    this.clearSession();

    if ((accessToken || refreshToken) && this.acessoService?.revokeToken) {
      return this.acessoService
        .revokeToken(refreshToken ?? undefined)
        .pipe(catchError(() => of(undefined)));
    }

    return of(undefined);
  }

  private clearSession(): void {
    this.tokenStorage.clear();
    this.clearProfileImage();
  }

  private loadProfileImageForSession(accessToken: string): void {
    if (this.profileImageAccessToken === accessToken) {
      return;
    }

    this.profileImageAccessToken = accessToken;
    this.imagemPerfilService.refreshImagemPerfilUsuario().subscribe({
      error: () => undefined,
    });
  }

  private clearProfileImage(): void {
    this.profileImageAccessToken = null;
    this.imagemPerfilService.clearImagemPerfilUsuario();
  }

  isAuthenticated(): boolean {
    const token = this.tokenStorage.getAccessToken();
    return !!token && !this.isTokenExpired(token);
  }
}
