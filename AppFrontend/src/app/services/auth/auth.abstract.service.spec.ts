import { Injectable } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { firstValueFrom, NEVER, of, throwError } from 'rxjs';
import { IAuth } from '../../model';
import { ThemeService } from '../../core/ui/theme/theme.service';
import { AcessoService } from '../acesso';
import { ImagemPerfilService } from '../imagem-perfil/imagem.perfil.service';
import { TokenStorageService } from './token/token.storage.service';
import { AuthServiceBase } from './auth.abstract.service';

@Injectable()
class AuthServiceTest extends AuthServiceBase {}

describe('AuthServiceBase', () => {
  let service: AuthServiceTest;
  let tokenStorage: jasmine.SpyObj<TokenStorageService>;
  let router: jasmine.SpyObj<Router>;
  let acessoService: jasmine.SpyObj<AcessoService>;
  let themeService: jasmine.SpyObj<ThemeService>;
  let imagemPerfilService: jasmine.SpyObj<ImagemPerfilService>;

  const auth: IAuth = {
    authenticated: true,
    accessToken: 'new-access-token',
    refreshToken: 'new-refresh-token',
    created: '',
    expiration: '',
  };

  function jwtWithExpiration(expiration: number): string {
    const payload = btoa(JSON.stringify({ exp: expiration }))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
    return `header.${payload}.signature`;
  }

  beforeEach(() => {
    tokenStorage = jasmine.createSpyObj('TokenStorageService', [
      'getAccessToken', 'getRefreshToken',
      'saveAccessToken', 'saveRefreshToken', 'clear',
    ]);
    router = jasmine.createSpyObj('Router', ['navigate']);
    acessoService = jasmine.createSpyObj('AcessoService', ['refreshToken', 'revokeToken']);
    themeService = jasmine.createSpyObj('ThemeService', ['refreshAccountTheme']);
    imagemPerfilService = jasmine.createSpyObj<ImagemPerfilService>('ImagemPerfilService', [
      'refreshImagemPerfilUsuario', 'clearImagemPerfilUsuario',
    ]);
    imagemPerfilService.refreshImagemPerfilUsuario.and.returnValue(of(null));

    tokenStorage.getAccessToken.and.returnValue(null);
    tokenStorage.getRefreshToken.and.returnValue(null);
    tokenStorage.clear.and.callFake(() => tokenStorage.getAccessToken.and.returnValue(null));
    tokenStorage.saveAccessToken.and.callFake((token) => tokenStorage.getAccessToken.and.returnValue(token));

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthServiceTest,
        { provide: TokenStorageService, useValue: tokenStorage },
        { provide: Router, useValue: router },
        { provide: AcessoService, useValue: acessoService },
        { provide: ThemeService, useValue: themeService },
        { provide: ImagemPerfilService, useValue: imagemPerfilService },
      ],
    });

    service = TestBed.inject(AuthServiceTest);
  });

  it('restores a non-expired access token without calling refresh', async () => {
    const accessToken = jwtWithExpiration(Math.floor(Date.now() / 1000) + 3600);
    tokenStorage.getAccessToken.and.returnValue(accessToken);

    await firstValueFrom(service.autoLogin());

    expect(acessoService.refreshToken).not.toHaveBeenCalled();
    expect(service.isAuthenticated()).toBeTrue();
    expect(themeService.refreshAccountTheme).toHaveBeenCalled();
    expect(imagemPerfilService.refreshImagemPerfilUsuario.calls.count()).toBe(1);
    await firstValueFrom(service.autoLogin());
    expect(imagemPerfilService.refreshImagemPerfilUsuario.calls.count()).toBe(1);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('refreshes an expired access token without navigating during initialization', async () => {
    tokenStorage.getAccessToken.and.returnValue(jwtWithExpiration(Math.floor(Date.now() / 1000) - 1));
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.refreshToken.and.returnValue(of(auth));

    await firstValueFrom(service.autoLogin());

    expect(acessoService.refreshToken).toHaveBeenCalledWith('refresh-token');
    expect(tokenStorage.saveAccessToken).toHaveBeenCalledWith(auth.accessToken);
    expect(tokenStorage.saveRefreshToken).toHaveBeenCalledWith(auth.refreshToken);
    expect(imagemPerfilService.refreshImagemPerfilUsuario.calls.count()).toBe(1);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('clears the session without refreshing when the refresh token is missing', async () => {
    tokenStorage.getAccessToken.and.returnValue(jwtWithExpiration(Math.floor(Date.now() / 1000) - 1));

    await firstValueFrom(service.autoLogin());

    expect(acessoService.refreshToken.calls.count()).toBe(0);
    expect(tokenStorage.clear.calls.count()).toBe(1);
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('clears the session when refresh returns an incomplete authentication', async () => {
    tokenStorage.getAccessToken.and.returnValue(jwtWithExpiration(Math.floor(Date.now() / 1000) - 1));
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.refreshToken.and.returnValue(of({ ...auth, refreshToken: '' }));

    await firstValueFrom(service.autoLogin());

    expect(tokenStorage.clear.calls.count()).toBe(1);
    expect(tokenStorage.saveAccessToken.calls.count()).toBe(0);
    expect(tokenStorage.saveRefreshToken.calls.count()).toBe(0);
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('persists tokens when logging in', () => {
    service.login(auth);

    expect(service.isAuthenticated()).toBeTrue();
    expect(tokenStorage.saveAccessToken).toHaveBeenCalledWith(auth.accessToken);
    expect(tokenStorage.saveRefreshToken).toHaveBeenCalledWith(auth.refreshToken);
    expect(imagemPerfilService.refreshImagemPerfilUsuario.calls.count()).toBe(1);
  });

  it('clears the session when refresh is rejected', async () => {
    tokenStorage.getAccessToken.and.returnValue(jwtWithExpiration(Math.floor(Date.now() / 1000) - 1));
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.refreshToken.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 401 })),
    );

    await firstValueFrom(service.autoLogin());

    expect(tokenStorage.clear).toHaveBeenCalled();
    expect(service.isAuthenticated()).toBeFalse();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('revokes the refresh session and clears local tokens on logout', async () => {
    tokenStorage.getAccessToken.and.returnValue('access-token');
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.revokeToken.and.returnValue(of(undefined));

    await firstValueFrom(service.logout());

    expect(acessoService.revokeToken).toHaveBeenCalledWith('refresh-token');
    expect(tokenStorage.clear.calls.count()).toBe(1);
    expect(imagemPerfilService.clearImagemPerfilUsuario.calls.count()).toBeGreaterThan(0);
  });

  it('clears the local session before the server revocation completes', () => {
    tokenStorage.getAccessToken.and.returnValue('access-token');
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.revokeToken.and.returnValue(NEVER);

    service.logout();

    expect(tokenStorage.clear.calls.count()).toBe(1);
  });

  it('revokes the refresh session on logout when the access token is missing', async () => {
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.revokeToken.and.returnValue(of(undefined));

    await firstValueFrom(service.logout());

    expect(acessoService.revokeToken).toHaveBeenCalledWith('refresh-token');
    expect(tokenStorage.clear.calls.count()).toBe(1);
  });

  it('preserves the refresh token when refresh fails because of a network error', async () => {
    tokenStorage.getAccessToken.and.returnValue(jwtWithExpiration(Math.floor(Date.now() / 1000) - 1));
    tokenStorage.getRefreshToken.and.returnValue('refresh-token');
    acessoService.refreshToken.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 0 })),
    );

    await firstValueFrom(service.autoLogin());

    expect(tokenStorage.clear).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
