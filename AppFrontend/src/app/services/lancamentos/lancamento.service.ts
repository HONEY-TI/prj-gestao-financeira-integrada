import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { formatMonthYearForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root'
})

export class LancamentoService extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'Lancamento');
  }

  getLancamentosByMesAno(mesAno: string | Date): any {
    const date = formatMonthYearForApi(mesAno);
    if (!date) {
      throw new Error('Mês e ano inválidos.');
    }

    return this.httpClient.get(`${this.backendUrl}/${date}`);
  }
}
