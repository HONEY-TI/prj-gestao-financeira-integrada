import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CustomInterceptor } from '../../shared/interceptors';
import { SaldoService } from './saldo.service';
import { environment } from '../../../environments/environment';

describe('SaldoService Unit Test', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SaldoService,
        { provide: HTTP_INTERCEPTORS, useClass: CustomInterceptor, multi: true }
      ]
    });
  });

  it('should be created', inject([SaldoService], (service: SaldoService) => {
    expect(service).toBeTruthy();
  }));

  it('should send a getSaldo request to the Saldo endpoint', inject(
    [SaldoService, HttpTestingController],
    (service: SaldoService, httpMock: HttpTestingController) => {

      const mockResponse: number = 989.9;

      service.getSaldo().subscribe((response: unknown) => {
        expect(response).toBe(mockResponse);
      });

      const expectedUrl = `${environment.backend_url}/Saldo`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a getSaldoAnual request to the Saldo endpoint', inject(
    [SaldoService, HttpTestingController],
    (service: SaldoService, httpMock: HttpTestingController) => {

      const mockResponse: number = 2500.25;
      const mockAno = `${new Date().getFullYear()}-01-01`;

      service.getSaldoAnual(new Date(new Date().getFullYear(), 0, 1)).subscribe((response: unknown) => {
        expect(response).toBe(mockResponse);
      });

      const expectedUrl = `${environment.backend_url}/Saldo/ByAno/${mockAno}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a getSaldoByMesAno request to the Saldo endpoint', inject(
    [SaldoService, HttpTestingController],
    (service: SaldoService, httpMock: HttpTestingController) => {

      const mockResponse: number = 84980.09;
      const mockMesAno = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-01`;

      service.getSaldoByMesANo(new Date()).subscribe((response: unknown) => {
        expect(response).toBe(mockResponse);
      });

      const expectedUrl = `${environment.backend_url}/Saldo/ByMesAno/${mockMesAno}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should fetch the annual balance again instead of reusing stale data', inject(
    [SaldoService, HttpTestingController],
    (service: SaldoService, httpMock: HttpTestingController) => {
      const date = `${new Date().getFullYear()}-01-01`;
      const requestUrl = `${environment.backend_url}/Saldo/ByAno/${date}`;
      let firstResponse: unknown;
      let secondResponse: unknown;

      service.getSaldoAnual(new Date(new Date().getFullYear(), 0, 1)).subscribe((response) => {
        firstResponse = response;
      });
      httpMock.expectOne(requestUrl).flush({ saldo: 100 });

      service.getSaldoAnual(new Date(new Date().getFullYear(), 0, 1)).subscribe((response) => {
        secondResponse = response;
      });
      httpMock.expectOne(requestUrl).flush({ saldo: 200 });

      expect(firstResponse).toEqual({ saldo: 100 });
      expect(secondResponse).toEqual({ saldo: 200 });
      httpMock.verify();
    }
  ));

  it('should fetch the monthly balance again instead of reusing stale data', inject(
    [SaldoService, HttpTestingController],
    (service: SaldoService, httpMock: HttpTestingController) => {
      const now = new Date();
      const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
      const requestUrl = `${environment.backend_url}/Saldo/ByMesAno/${date}`;
      let firstResponse: unknown;
      let secondResponse: unknown;

      service.getSaldoByMesANo(now).subscribe((response) => {
        firstResponse = response;
      });
      httpMock.expectOne(requestUrl).flush({ saldo: 10 });

      service.getSaldoByMesANo(now).subscribe((response) => {
        secondResponse = response;
      });
      httpMock.expectOne(requestUrl).flush({ saldo: 20 });

      expect(firstResponse).toEqual({ saldo: 10 });
      expect(secondResponse).toEqual({ saldo: 20 });
      httpMock.verify();
    }
  ));
});
