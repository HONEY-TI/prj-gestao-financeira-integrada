import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { formatMonthYearForApi } from '../../shared/ultils/date.utils';
import { ILancamento } from '../../model';
import { Observable } from 'rxjs';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class LancamentoService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'Lancamento');

    this.httpClient = httpClient;
  }

  getLancamentosByMesAno(mesAno: string | Date): Observable<ILancamento[]> {
    const date = formatMonthYearForApi(mesAno);
    if (!date) {
      throw new Error('Mês e ano inválidos.');
    }

    return this.httpClient.get<ILancamento[]>(`${this.backendUrl}/${date}`);
  }
}
