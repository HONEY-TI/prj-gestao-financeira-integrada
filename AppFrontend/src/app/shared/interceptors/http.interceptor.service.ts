import { Injectable, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Injector } from '@angular/core';
import { BehaviorSubject, Observable, catchError, finalize, shareReplay, switchMap, throwError } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LoadingComponent } from '../../core/ui';
import { IAuth } from '../../model';
import { AcessoService } from '../../services/acesso';
import { TokenStorageService } from '../../services/auth';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CustomInterceptor implements HttpInterceptor {
  private tokenService = inject(TokenStorageService);
  private modalService = inject(NgbModal);
  private injector = inject(Injector);

  private activeRequests = 0;
  private isModalOpen$ = new BehaviorSubject<boolean>(false);
  private refreshInProgress = false;
  private refreshCall$: Observable<IAuth> | null = null;
  private loadingModalRef: import('@ng-bootstrap/ng-bootstrap').NgbModalRef | null = null;

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.showLoader();

    // 🔹 Identifica se a requisição é para refresh token
    const isRefreshRequest = request.url.includes('/refreshtoken/');
    const modifiedRequest = isRefreshRequest ? request : this.setModifiedRequest(request);

    return next.handle(modifiedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        // 🔹 Tenta refresh apenas se for 401 e não for o próprio endpoint de refresh
        if (error.status === 401 && !isRefreshRequest) {
          return this.handleRefreshToken(request, next);
        }
        return this.handleStandardError(error);
      }),
      finalize(() => this.hideLoader()),
    );
  }

  private conolseLog = (message: string): void => {
    if (!environment.production) {
      console.log(message);
    }
  };

  /**
   * 🔹 Trata apenas erros normais (400, 403, 404 etc.)
   */
  private handleStandardError(error: HttpErrorResponse) {
    if (error.ok === false && error.status === 0)
      return throwError(() => 'Erro de conexão, tente mais tarde.');
    if (error.status === 400) return throwError(() => error.error);
    if (error.status === 403) return throwError(() => 'Acesso não autorizado!');
    if (error.status === 500) {
      this.conolseLog(error.message);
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

    const isRefreshRequest = request.url.includes('/refreshtoken/');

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
        this.tokenService.saveAccessToken(auth.accessToken);
        this.tokenService.saveRefreshToken(auth.refreshToken);
        const req = isRefreshRequest ? request : this.setModifiedRequest(request);
        return next.handle(req);
      }),
      catchError(() => {
        this.tokenService.clear();
        return throwError(() => 'Sessão expirada, faça login novamente.');
      }),
    );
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
      },
    });
  }

  /**
   * 🔹 Mostra o modal de Loading enquanto houver requests ativas
   */
  private showLoader(): void {
    this.activeRequests++;
    if (!this.isModalOpen$.value) {
      this.isModalOpen$.next(true);
      this.loadingModalRef = this.modalService.open(LoadingComponent, {
        centered: true,
        fullscreen: true,
        windowClass: 'loading-modal',
        backdrop: 'static',
        keyboard: false,
      });
    }
  }

  /**
   * 🔹 Esconde o modal de Loading quando todas requests finalizarem
   */
  private hideLoader(): void {
    if (this.activeRequests > 0) this.activeRequests--;
    if (this.activeRequests === 0 && this.isModalOpen$.value) {
      this.isModalOpen$.next(false);
      if (this.loadingModalRef) {
        this.loadingModalRef.close();
        this.loadingModalRef = null;
      }
    }
  }
}
