import { Injectable, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
  HttpContextToken,
} from '@angular/common/http';
import { Injector } from '@angular/core';
import { Observable, catchError, finalize, shareReplay, switchMap, throwError } from 'rxjs';
import { IAuth } from '../../model';
import { AcessoService } from '../../services/acesso';
import { TokenStorageService } from '../../services/auth';
import { LoadingService } from '../../core/ui/loading/loading.service';

const RETRIED_REQUEST = new HttpContextToken<boolean>(() => false);

@Injectable({
  providedIn: 'root',
})
export class CustomInterceptor implements HttpInterceptor {
  private tokenService = inject(TokenStorageService);
  private injector = inject(Injector);
  private loadComponent = inject(LoadingService);
  private refreshInProgress = false;
  private refreshCall$: Observable<IAuth> | null = null;

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.showLoader();

    // 🔹 Identifica se a requisição é para refresh token
    const isRefreshRequest = request.url.toLowerCase().includes('/refreshtoken');
    const modifiedRequest = isRefreshRequest ? request : this.setModifiedRequest(request);

    return next.handle(modifiedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        // 🔹 Tenta refresh apenas se for 401 e não for o próprio endpoint de refresh
        if (error.status === 401 && !isRefreshRequest && !request.context.get(RETRIED_REQUEST)) {
          return this.handleRefreshToken(request, next);
        }
        if (isRefreshRequest) {
          return this.handleRefreshEndpointError(error);
        }
        return this.handleStandardError(error);
      }),
      finalize(() => this.hideLoader()),
    );
  }

  /**
   * 🔹 Trata apenas erros normais (400, 403, 404 etc.)
   */
  private handleStandardError(error: HttpErrorResponse) {
    if (error.ok === false && error.status === 0) {
      this.tokenService.signOut();
      return throwError(() => 'Erro de conexão, tente mais tarde.');
    }
    if (error.status === 400) return throwError(() => error.error);
    if (error.status === 403 || error.status === 401) {
      this.tokenService.pageNotFound();
      return throwError(() => 'Acesso não autorizado!');
    }

    if (error.status === 500) {
      //console.log(error.message);
      return throwError(() => error.error);
    }
    if (error.status === 404) {
      this.tokenService.signOut();
      return throwError(() => 'Recurso não encontrado.');
    }
    return throwError(() => 'Erro inesperado, atualize a página ou faça login novamente.');
  }

  /**
   * 🔹 Trata especificamente erro 401 (AccessToken inválido/expirado)
   * 🔹 Aguarda a conclusão de qualquer refresh em andamento antes de refazer a requisição
   */
  private handleRefreshToken(request: HttpRequest<unknown>, next: HttpHandler) {
    // Resolve lazily to avoid a cycle while HttpClient builds the interceptor chain.
    const acessoService = this.injector.get(AcessoService);
    const refreshToken = this.tokenService.getRefreshToken();
    if (!refreshToken) {
      this.tokenService.signOut();
      return throwError(() => 'Sessão expirada, faça login novamente.');
    }

    if (!this.refreshInProgress) {
      this.refreshInProgress = true;
      this.refreshCall$ = acessoService.refreshToken(refreshToken).pipe(
        finalize(() => {
          this.refreshInProgress = false;
          this.refreshCall$ = null;
        }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }

    return this.refreshCall$!.pipe(
      switchMap((auth: IAuth) => {
        if (!auth?.authenticated || !auth.accessToken || !auth.refreshToken) {
          throw new Error('Refresh token não renovou a sessão.');
        }

        this.tokenService.saveAccessToken(auth.accessToken);
        this.tokenService.saveRefreshToken(auth.refreshToken);
        const req = this.setModifiedRequest(
          request.clone({ context: request.context.set(RETRIED_REQUEST, true) }),
        );
        return next.handle(req);
      }),
      catchError((error: unknown) => {
        // Keep the refresh token available when the API is unreachable. A
        // rejected refresh response, or an incomplete response, is terminal.
        if (error instanceof HttpErrorResponse && error.status === 0) {
          return throwError(() => error);
        }
        this.tokenService.signOut();
        return throwError(() => 'Sessão expirada, faça login novamente.');
      }),
    );
  }

  private handleRefreshEndpointError(error: HttpErrorResponse): Observable<never> {
    if (error.status === 0) {
      return throwError(() => error);
    }

    this.tokenService.signOut();
    return throwError(() => 'Sessão expirada, faça login novamente.');
  }

  /**
   * 🔹 Clona a request e adiciona o Authorization Header
   */
  private setModifiedRequest(request: HttpRequest<unknown>) {
    const accessToken = this.tokenService.getAccessToken();
    if (!accessToken) {
      return request;
    }

    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${accessToken}`,
        'Cache-Control': 'no-store',
        Pragma: 'no-cache',
      },
    });
  }

  /**
   * 🔹 Mostra o modal de Loading enquanto houver requests ativas
   */
  private showLoader(): void {
    this.loadComponent.show();
  }

  /**
   * 🔹 Esconde o modal de Loading quando todas requests finalizarem
   */
  private hideLoader(): void {
    this.loadComponent.hide();
  }
}
