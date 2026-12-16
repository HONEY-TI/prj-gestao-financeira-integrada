import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CustomInterceptor } from '..';
import { environment } from '../../../environments/environment';
import { IDespesa, ICategoria } from '../../model';
import { DespesaService } from './despesa.service';

describe('Unit Test DespesaService', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers:[DespesaService,
        { provide: HTTP_INTERCEPTORS, useClass: CustomInterceptor, multi: true, }
      ]
    });
  });

  it('should be created', inject([DespesaService], (service: DespesaService) => {
    expect(service).toBeTruthy();
  }));

  it('should send a getDespesas request to the Despesa endpoint', inject(
    [DespesaService, HttpTestingController],
    (service: DespesaService, httpMock: HttpTestingController) => {

      const mockResponse : IDespesa[] = [
        { id: 1, data: new Date(), descricao: 'Teste Despesas 1', valor: 1.05, dataVencimento: new Date(), categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 } },
        { id: 2, data: new Date(), descricao: 'Teste Despesas 2', valor: 2.05, dataVencimento: new Date(), categoria: { id: 2, descricao: 'Categoria 2', idTipoCategoria: 1 } },
        { id: 3, data: new Date(), descricao: 'Teste Despesas 3', valor: 3.05, dataVencimento: new Date(), categoria: { id: 4, descricao: 'Categoria 4', idTipoCategoria: 1 } },
      ];

      service.getDespesas().subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Despesa`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a getDespesaById request to the Despesa endpoint', inject(
    [DespesaService, HttpTestingController],
    (service: DespesaService, httpMock: HttpTestingController) => {

      const idDespesa = 1;
      const mockResponse: IDespesa = {
        id: 1,
        data: new Date(),
        descricao: 'Teste Despesas 1',
        valor: 1.05,
        dataVencimento: new Date(),
        categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 }
      };

      service.getDespesaById(1).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Despesa/GetById/${idDespesa}`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a getCategorias request to the Categoria endpoint', inject(
    [DespesaService, HttpTestingController],
    (service: DespesaService, httpMock: HttpTestingController) => {

      const mockResponse : ICategoria[] = [
        {
          id: 1,
          descricao: "Teste categoria despesa",
          idTipoCategoria: 1
        },
        {
          id: 2,
          descricao: "Teste categoria receita",
          idTipoCategoria: 2
        }
      ];

      service.getDespesasCategorias().subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Categoria/GetByTipoCategoria/1`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a postDespesa request to the Despesa endpoint', inject(
    [DespesaService, HttpTestingController],
    (service: DespesaService, httpMock: HttpTestingController) => {
      const despesa : IDespesa = {
        id: 1,
        data: new Date(),
        descricao: 'Teste Despesas 1',
        valor: 1.05,
        dataVencimento: null,
        categoria: { id: 2, descricao: 'Categoria 1', idTipoCategoria: 1 }
      };

      const mockResponse = { message: true, Despesa: despesa  };
      service.postDespesa(despesa).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Despesa`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('POST');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a putDespesa request to the Despesa endpoint', inject(
    [DespesaService, HttpTestingController],
    (service: DespesaService, httpMock: HttpTestingController) => {
      const despesa : IDespesa = {
        id: 1,
        data: new Date(),
        descricao: 'Teste Despesas 1',
        valor: 1.05,
        dataVencimento: null,
        categoria: { id: 2, descricao: 'Categoria 2', idTipoCategoria: 1 }
      };

      const mockResponse = { message: true, Despesa: despesa  };
      service.putDespesa(despesa).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Despesa`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('PUT');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));

  it('should send a deleteDespesa request to the Despesa endpoint', inject(
    [DespesaService, HttpTestingController],
    (service: DespesaService, httpMock: HttpTestingController) => {
      const mockResponse = true;
      const mockIdDespesa = 200;

      service.deleteDespesa(mockIdDespesa).subscribe((response: unknown) => {
        expect(response).toBeTruthy();
      });

      const expectedUrl = `${environment.backend_url}/Despesa/${ mockIdDespesa }`;
      const req = httpMock.expectOne(expectedUrl);
      expect(req.request.method).toBe('DELETE');

      req.flush(mockResponse);
      httpMock.verify();
    }
  ));
});
