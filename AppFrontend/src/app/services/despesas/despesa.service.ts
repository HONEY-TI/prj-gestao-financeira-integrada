import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IDespesa } from '../../model';
import { formatDateForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root'
})

export class DespesaService extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'Despesa');
  }

  getDespesas(): any {
    return this.httpClient.get(`${ this.backendUrl }`);
  }

  getDespesaById(idDespesa: number): any {
    return this.httpClient.get(`${ this.backendUrl }/GetById/${idDespesa}`);
  }

  getDespesasCategorias(): any {
    return this.httpClient.get(`${ this.backendUrl.replace('/despesa', '/categoria') }/GetByTipoCategoria/1`);
  }

  postDespesa(despesa: IDespesa): any {
    return this.httpClient.post<IDespesa>(`${this.backendUrl}`, this.toApiModel(despesa));
  }

  putDespesa(despesa: IDespesa): any {
    return this.httpClient.put<IDespesa>(`${this.backendUrl}`, this.toApiModel(despesa));
  }

  private toApiModel(despesa: IDespesa): IDespesa {
    return {
      ...despesa,
      data: formatDateForApi(despesa.data),
      dataVencimento: formatDateForApi(despesa.dataVencimento)
    };
  }

  deleteDespesa(idDespesa: number): any {
    return this.httpClient.delete(`${ this.backendUrl }/${idDespesa}`);
  }
}
