import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ISaldo } from '../../model';
import { formatDateForApi, formatMonthYearForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class SaldoService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'Saldo');

    this.httpClient = httpClient;
  }

  public getSaldo(): Observable<ISaldo> {
    return this.httpClient.get<ISaldo>(`${this.backendUrl}`);
  }

  public getSaldoAnual(ano: Date): Observable<ISaldo> {
    const date = formatDateForApi(ano);
    if (!date) {
      throw new Error('Ano inválido.');
    }

    return this.httpClient.get<ISaldo>(`${this.backendUrl}/ByAno/${date}`);
  }

  public getSaldoByMesANo(mesAno: Date): Observable<ISaldo> {
    const date = formatMonthYearForApi(mesAno);
    if (!date) {
      throw new Error('Mês e ano inválidos.');
    }

    return this.httpClient.get<ISaldo>(`${this.backendUrl}/ByMesAno/${date}`);
  }
}
