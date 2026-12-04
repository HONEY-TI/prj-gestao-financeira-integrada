import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { ISaldo } from '../../model';
import { formatDateForApi, formatMonthYearForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';


@Injectable({
  providedIn: 'root'
})

export class SaldoService extends BaseService {
  private cacheAnual = new Map<string, Observable<ISaldo>>();
  private cacheMensal = new Map<string, Observable<ISaldo>>();

  constructor(public httpClient: HttpClient) {
     super(httpClient, 'Saldo');
  }

  public getSaldo(): Observable<ISaldo> {
    return this.httpClient.get<ISaldo>(`${this.backendUrl}`);
  }

  public getSaldoAnual(ano: Date): Observable<ISaldo> {
    const date = formatDateForApi(ano);
    if (!date) {
      throw new Error('Ano inválido.');
    }

    const key = date.substring(0, 4);
    if (!this.cacheAnual.has(key)) {
      const req$ = this.httpClient
        .get<ISaldo>(`${this.backendUrl}/ByAno/${date}`)
        .pipe(shareReplay(1));
      this.cacheAnual.set(key, req$);
    }
    return this.cacheAnual.get(key)!;
  }

  public getSaldoByMesANo(mesAno: Date): Observable<ISaldo> {
    const date = formatMonthYearForApi(mesAno);
    if (!date) {
      throw new Error('Mês e ano inválidos.');
    }

    const key = date.substring(0, 7);
    if (!this.cacheMensal.has(key)) {
      const req$ = this.httpClient
        .get<ISaldo>(`${this.backendUrl}/ByMesAno/${date}`)
        .pipe(shareReplay(1));
      this.cacheMensal.set(key, req$);
    }
    return this.cacheMensal.get(key)!;
  }
}
