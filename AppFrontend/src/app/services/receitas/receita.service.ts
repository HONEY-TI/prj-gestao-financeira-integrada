import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { IReceita } from '../../model';
import { ICategoria } from '../../model';
import { Observable } from 'rxjs';
import { formatDateForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class ReceitaService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'Receita');

    this.httpClient = httpClient;
  }

  getReceitas(): Observable<IReceita[]> {
    return this.httpClient.get<IReceita[]>(`${this.backendUrl}`);
  }

  getReceitaById(idReceita: string | number): Observable<IReceita> {
    return this.httpClient.get<IReceita>(`${this.backendUrl}/GetById/${idReceita}`);
  }

  getReceitasCategorias(): Observable<ICategoria[]> {
    return this.httpClient.get<ICategoria[]>(
      `${this.backendUrl.replace('/Receita', '/Categoria')}/GetByTipoCategoria/2`,
    );
  }

  postReceita(receita: IReceita): Observable<IReceita> {
    return this.httpClient.post<IReceita>(`${this.backendUrl}`, this.toApiModel(receita));
  }

  putReceita(receita: IReceita): Observable<IReceita> {
    return this.httpClient.put<IReceita>(`${this.backendUrl}`, this.toApiModel(receita));
  }

  private toApiModel(receita: IReceita): IReceita {
    return {
      ...receita,
      data: formatDateForApi(receita.data),
    };
  }

  deleteReceita(idReceita: string | number): Observable<boolean> {
    return this.httpClient.delete<boolean>(`${this.backendUrl}/${idReceita}`);
  }
}
