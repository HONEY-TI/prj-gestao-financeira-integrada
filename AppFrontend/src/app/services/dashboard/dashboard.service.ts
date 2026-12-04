import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { formatDateForApi } from '../../shared/ultils/date.utils';
import { BaseService } from '../abstract/base.service';


@Injectable({
  providedIn: 'root'
})

export class DashboardService extends BaseService {
  constructor(public httpClient: HttpClient) {
    super(httpClient, 'graficos');
  }

  getDataGraphicByYear(ano: Date) : any {
    const date = formatDateForApi(ano);
    if (!date) {
      throw new Error('Ano inválido.');
    }

    return this.httpClient.get(`${this.backendUrl}/Bar/${date}`);
  }
}
