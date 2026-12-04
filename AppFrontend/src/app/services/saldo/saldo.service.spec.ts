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

      service.getSaldo().subscribe((response: any) => {
        expect(response).toBe(mockResponse);
      });

      const expectedUrl = `${environment.BACKEND_URL}/Saldo`;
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

      service.getSaldoAnual(new Date(new Date().getFullYear(), 0, 1)).subscribe((response: any) => {
        expect(response).toBe(mockResponse);
      });

      const expectedUrl = `${environment.BACKEND_URL}/Saldo/ByAno/${mockAno}`;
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

      service.getSaldoByMesANo(new Date()).subscribe((response: any) => {
        expect(response).toBe(mockResponse);
      });

      const expectedUrl = `${environment.BACKEND_URL}/Saldo/ByMesAno/${mockMesAno}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));
});
