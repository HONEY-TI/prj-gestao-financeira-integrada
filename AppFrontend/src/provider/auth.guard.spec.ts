import { TestBed } from '@angular/core/testing';
import { AuthGuard } from './auth.guard';
import { Router } from '@angular/router';
import { UrlTree } from '@angular/router';
import { AuthServiceBase } from '../app/services/auth/auth.abstract.service';
import { firstValueFrom, Observable, of } from 'rxjs';

describe('AuthGuard Unit Test', () => {
  let authGuard: AuthGuard;
  let authServiceMock: jasmine.SpyObj<AuthServiceBase>;
  let routerMock: jasmine.SpyObj<Router>;
  const loginUrlTree = {} as UrlTree;

  beforeEach(() => {
    authServiceMock = jasmine.createSpyObj<AuthServiceBase>('AuthServiceBase', [
      'isAuthenticated', 'autoLogin',
    ]);
    authServiceMock.autoLogin.and.returnValue(of(undefined));

    routerMock = jasmine.createSpyObj<Router>('Router', ['navigate', 'createUrlTree']);
    routerMock.createUrlTree.and.returnValue(loginUrlTree);

    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: AuthServiceBase, useValue: authServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    });

    authGuard = TestBed.inject(AuthGuard);
  });

  it('should be created', () => {
    expect(authGuard).toBeTruthy();
  });

  it('should allow activation when authenticated', async () => {
    authServiceMock.isAuthenticated.and.returnValue(true);
    const result = authGuard.canActivate();
    expect(result).toBeTrue();
    expect(authServiceMock.autoLogin).not.toHaveBeenCalled();
    expect(routerMock.navigate).not.toHaveBeenCalled();
  });

  it('should restore the session before redirecting when the access token expired', async () => {
    authServiceMock.isAuthenticated.and.returnValue(false);
    authServiceMock.isAuthenticated.and.returnValues(false, true);

    const result = await firstValueFrom(authGuard.canActivate() as Observable<boolean | UrlTree>);

    expect(result).toBeTrue();
    expect(authServiceMock.autoLogin).toHaveBeenCalled();
    expect(routerMock.createUrlTree).not.toHaveBeenCalled();
  });

  it('redirects to login when session restoration fails', async () => {
    authServiceMock.isAuthenticated.and.returnValue(false);
    const result = await firstValueFrom(authGuard.canActivate() as Observable<boolean | UrlTree>);

    expect(result).toBe(loginUrlTree);
    expect(routerMock.createUrlTree).toHaveBeenCalledWith(['/login']);
  });
});
