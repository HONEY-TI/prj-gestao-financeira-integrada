import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest } from '@angular/common/http';
import { TestBed, fakeAsync, flush } from '@angular/core/testing';
import { Observable, Subject, of, throwError } from 'rxjs';
import { IAuth } from '../../model';
import { LoadingService } from '../../core/ui/loading/loading.service';
import { AcessoService } from '../../services/acesso';
import { TokenStorageService } from '../../services/auth/token/token.storage.service';
import { CustomInterceptor } from './http.interceptor.service';

describe('CustomInterceptor', () => {
  let interceptor: CustomInterceptor;
  let tokenStorage: jasmine.SpyObj<TokenStorageService>;
  let acessoService: jasmine.SpyObj<AcessoService>;
  let loadingService: jasmine.SpyObj<LoadingService>;
  let handler: jasmine.SpyObj<HttpHandler>;

  const refreshedAuth: IAuth = {
    authenticated: true,
    accessToken: 'refreshed-access-token',
    refreshToken: 'refreshed-refresh-token',
    created: '',
    expiration: '',
  };

  beforeEach(() => {
    tokenStorage = jasmine.createSpyObj('TokenStorageService', [
      'getAccessToken', 'getRefreshToken', 'saveAccessToken', 'saveRefreshToken',
      'signOut', 'pageNotFound',
    ]);
    acessoService = jasmine.createSpyObj('AcessoService', ['refreshToken']);
    loadingService = jasmine.createSpyObj('LoadingService', ['show', 'hide']);
    handler = jasmine.createSpyObj('HttpHandler', ['handle']);

    tokenStorage.getAccessToken.and.returnValue('expired-access-token');
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        CustomInterceptor,
        { provide: TokenStorageService, useValue: tokenStorage },
        { provide: AcessoService, useValue: acessoService },
        { provide: LoadingService, useValue: loadingService },
      ],
    });

    interceptor = TestBed.inject(CustomInterceptor);
  });

  it('uses one refresh call for simultaneous 401 responses', fakeAsync(() => {
    const refresh$ = new Subject<IAuth>();
    acessoService.refreshToken.and.returnValue(refresh$);
    let initialRequests = 0;
    handler.handle.and.callFake((request: HttpRequest<unknown>): Observable<HttpEvent<unknown>> => {
      if (request.url.endsWith('/one') || request.url.endsWith('/two')) {
        initialRequests += 1;
        if (initialRequests <= 2) {
          return throwError(() => new HttpErrorResponse({ status: 401, url: request.url }));
        }
      }
      return of({} as HttpEvent<unknown>);
    });

    interceptor.intercept(new HttpRequest('GET', '/one'), handler).subscribe();
    interceptor.intercept(new HttpRequest('GET', '/two'), handler).subscribe();
    expect(acessoService.refreshToken).toHaveBeenCalledTimes(1);

    refresh$.next(refreshedAuth);
    refresh$.complete();
    flush();

    expect(handler.handle).toHaveBeenCalledTimes(4);
    expect(tokenStorage.saveAccessToken).toHaveBeenCalledWith(refreshedAuth.accessToken);
    expect(tokenStorage.saveRefreshToken).toHaveBeenCalledWith(refreshedAuth.refreshToken);
  }));

  it('repeats a request at most once after refresh', fakeAsync(() => {
    acessoService.refreshToken.and.returnValue(of(refreshedAuth));
    handler.handle.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401, url: '/resource' })),
    );

    interceptor.intercept(new HttpRequest('GET', '/resource'), handler).subscribe({ error: () => undefined });
    flush();

    expect(acessoService.refreshToken).toHaveBeenCalledTimes(1);
    expect(handler.handle).toHaveBeenCalledTimes(2);
    expect(tokenStorage.signOut).toHaveBeenCalledTimes(1);
  }));

  it('clears the session when a 401 cannot be refreshed or the response is incomplete', fakeAsync(() => {
    tokenStorage.getRefreshToken.and.returnValue(null);
    handler.handle.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401, url: '/resource' })),
    );

    interceptor.intercept(new HttpRequest('GET', '/resource'), handler).subscribe({ error: () => undefined });
    flush();

    expect(acessoService.refreshToken).not.toHaveBeenCalled();
    expect(tokenStorage.signOut).toHaveBeenCalledTimes(1);

    tokenStorage.signOut.calls.reset();
    handler.handle.calls.reset();
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.refreshToken.and.returnValue(of({ ...refreshedAuth, refreshToken: '' }));

    interceptor.intercept(new HttpRequest('GET', '/resource'), handler).subscribe({ error: () => undefined });
    flush();

    expect(acessoService.refreshToken).toHaveBeenCalledTimes(1);
    expect(tokenStorage.signOut).toHaveBeenCalledTimes(1);
  }));

  it('ends the session when refresh is rejected', fakeAsync(() => {
    acessoService.refreshToken.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401, url: '/refreshtoken' })),
    );
    handler.handle.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401, url: '/resource' })),
    );

    interceptor.intercept(new HttpRequest('GET', '/resource'), handler).subscribe({ error: () => undefined });
    flush();

    expect(tokenStorage.signOut).toHaveBeenCalledTimes(1);
  }));

  it('handles non-refresh HTTP errors without starting a refresh', () => {
    const cases = [
      { status: 0, expected: 'Erro de conexão, tente mais tarde.' },
      { status: 400, response: { validation: true }, expected: { validation: true } },
      { status: 403, expected: 'Acesso não autorizado!' },
      { status: 404, expected: 'Recurso não encontrado.' },
      { status: 500, response: { server: true }, expected: { server: true } },
      { status: 418, expected: 'Erro inesperado, atualize a página ou faça login novamente.' },
    ];

    for (const [index, testCase] of cases.entries()) {
      handler.handle.and.returnValue(
        throwError(() => new HttpErrorResponse({
          status: testCase.status,
          error: testCase.response,
          url: `/resource/${index}`,
        })),
      );
      let actualError: unknown;

      interceptor
        .intercept(new HttpRequest('GET', `/resource/${index}`), handler)
        .subscribe({ error: (error) => actualError = error });

      expect(actualError).toEqual(testCase.expected);
    }

    expect(acessoService.refreshToken).not.toHaveBeenCalled();
    expect(tokenStorage.signOut).toHaveBeenCalledTimes(2);
    expect(tokenStorage.pageNotFound).toHaveBeenCalledTimes(1);
  });

  it('does not start a nested refresh for the body-based refresh endpoint', fakeAsync(() => {
    handler.handle.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401, url: '/api/acesso/refreshtoken' })),
    );

    interceptor
      .intercept(
        new HttpRequest('POST', '/api/acesso/refreshtoken', { refreshToken: 'refresh-token' }),
        handler,
      )
      .subscribe({ error: () => undefined });
    flush();

    expect(acessoService.refreshToken).not.toHaveBeenCalled();
    expect(handler.handle).toHaveBeenCalledTimes(1);
    expect(tokenStorage.signOut).toHaveBeenCalledTimes(1);
  }));

  it('preserves the session when refresh fails because of a network error', fakeAsync(() => {
    acessoService.refreshToken.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 0, url: '/refreshtoken' })),
    );
    handler.handle.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401, url: '/resource' })),
    );

    let error: unknown;
    interceptor.intercept(new HttpRequest('GET', '/resource'), handler).subscribe({ error: value => error = value });
    flush();

    expect(error).toBeInstanceOf(HttpErrorResponse);
    expect(tokenStorage.signOut).not.toHaveBeenCalled();
  }));
});
