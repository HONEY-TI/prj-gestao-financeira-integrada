import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CustomInterceptor } from '..';
import { environment } from '../../../environments/environment';
import { ILancamento } from '../../model';
import { LancamentoService } from './lancamento.service';

describe('Unit Test LancamentoService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers:[LancamentoService,
        { provide: HTTP_INTERCEPTORS, useClass: CustomInterceptor, multi: true, }
      ]
    });
  });

  it('should be created', inject([LancamentoService], (service: LancamentoService) => {
    // Assert
    expect(service).toBeTruthy();
  }));

  it('should send a getLancamentoByMesAno request to the Lancamento endpoint', inject(
    [LancamentoService, HttpTestingController],
    (service: LancamentoService, httpMock: HttpTestingController) => {
      const mockResponse : ILancamento[] = [ ];
      const mockDate = new Date();

      service.getLancamentosByMesAno(mockDate).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Lancamento/${mockDate.getFullYear()}-${String(mockDate.getMonth() + 1).padStart(2, '0')}-01`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));
});
