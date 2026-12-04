import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IReceita } from '../../model';
import { formatDateForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root'
})

export class ReceitaService extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'Receita');
  }

  getReceitas(): any {
    return this.httpClient.get(`${ this.backendUrl }`);
  }

  getReceitaById(idReceita: number): any {
    return this.httpClient.get(`${ this.backendUrl }/GetById/${idReceita}`);
  }

  getReceitasCategorias(): any {
    return this.httpClient.get(`${ this.backendUrl.replace('/Receita', '/Categoria') }/GetByTipoCategoria/2`);
  }

  postReceita(receita: IReceita): any {
    return this.httpClient.post<IReceita>(`${this.backendUrl}`, this.toApiModel(receita));
  }

  putReceita(receita: IReceita): any {
    return this.httpClient.put<IReceita>(`${this.backendUrl}`, this.toApiModel(receita));
  }

  private toApiModel(receita: IReceita): IReceita {
    return {
      ...receita,
      data: formatDateForApi(receita.data)
    };
  }

  deleteReceita(idReceita: number): any {
    return this.httpClient.delete(`${ this.backendUrl }/${idReceita}`);
  }
}
