import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { ILogin, IAcesso } from '../../model';
import { AcessoService } from './acesso.service';

describe('Unit Test AcessoService', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AcessoService],
    });
  });

  it('should be created', inject([AcessoService], (service: AcessoService) => {
    expect(service).toBeTruthy();
  }));

  it('should send a POST request to the Acesso/SignIn endpoint', inject(
    [AcessoService, HttpTestingController],
    (service: AcessoService, httpMock: HttpTestingController) => {
      const loginData: ILogin = {
        email: 'user@example.com',
        senha: 'teste',
      };

      const mockResponse = { message: true };
      service.signIn(loginData).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });
      const expectedUrl = `${environment.backend_url}/acesso/SignIn`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a POST request to the /Acesso endpoint', inject(
    [AcessoService, HttpTestingController],
    (service: AcessoService, httpMock: HttpTestingController) => {
      const AcessoData: IAcesso = {
        nome: 'Teste ',
        sobreNome: 'Usuario',
        telefone: '(21) 9999-9999',
        email: 'user@example.com',
        senha: '12345',
        confirmaSenha: '12345'
      };

      const mockResponse = { message: true };
      service.createUsuario(AcessoData).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });
      const expectedUrl = `${environment.backend_url}/acesso`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a POST request to the /Acesso/ChangePassword endpoint', inject(
    [AcessoService, HttpTestingController],
    (service: AcessoService, httpMock: HttpTestingController) => {
      const login: ILogin = {
        senha: '12345',
        confirmaSenha: '12345'
      };

      const mockResponse = { message: true };
      service.changePassword(login).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/acesso/ChangePassword`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send the refresh token to the refresh endpoint', inject(
    [AcessoService, HttpTestingController],
    (service: AcessoService, httpMock: HttpTestingController) => {
      const refreshToken = 'refresh-token';

      service.refreshToken(refreshToken).subscribe();

      const req = httpMock.expectOne(`${environment.backend_url}/acesso/refreshtoken`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ refreshToken });
      req.flush({});
      httpMock.verify();
    }
  ));

  it('should revoke the current refresh session', inject(
    [AcessoService, HttpTestingController],
    (service: AcessoService, httpMock: HttpTestingController) => {
      service.revokeToken('refresh-token').subscribe();

      const req = httpMock.expectOne(`${environment.backend_url}/acesso/RevokeToken`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ refreshToken: 'refresh-token' });
      req.flush(null);
      httpMock.verify();
    }
  ));
});
