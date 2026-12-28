import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { IDespesa } from '../../model';
import { Observable } from 'rxjs';
import { ICategoria } from '../../model';
import { formatDateForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class DespesaService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'Despesa');

    this.httpClient = httpClient;
  }

  getDespesas(): Observable<IDespesa[]> {
    return this.httpClient.get<IDespesa[]>(`${this.backendUrl}`);
  }

  getDespesaById(idDespesa: string | number): Observable<IDespesa> {
    return this.httpClient.get<IDespesa>(`${this.backendUrl}/GetById/${idDespesa}`);
  }

  getDespesasCategorias(): Observable<ICategoria[]> {
    return this.httpClient.get<ICategoria[]>(
      `${this.backendUrl.replace('/Despesa', '/Categoria')}/GetByTipoCategoria/1`,
    );
  }

  postDespesa(despesa: IDespesa): Observable<IDespesa> {
    return this.httpClient.post<IDespesa>(`${this.backendUrl}`, this.toApiModel(despesa));
  }

  putDespesa(despesa: IDespesa): Observable<IDespesa> {
    return this.httpClient.put<IDespesa>(`${this.backendUrl}`, this.toApiModel(despesa));
  }

  private toApiModel(despesa: IDespesa): IDespesa {
    return {
      ...despesa,
      data: formatDateForApi(despesa.data),
      dataVencimento: formatDateForApi(despesa.dataVencimento),
    };
  }

  deleteDespesa(idDespesa: string | number): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${this.backendUrl}/${idDespesa}`);
  }
}
