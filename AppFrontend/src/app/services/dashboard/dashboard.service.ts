import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { formatDateForApi } from '../../shared/ultils/date.utils';
import { Observable } from 'rxjs';
import { ChartDataset } from 'chart.js';
import { BaseService } from '../abstract/base.service';

@Injectable({
  providedIn: 'root',
})
export class DashboardService extends BaseService {
  httpClient: HttpClient;

  constructor() {
    const httpClient = inject(HttpClient);

    super(httpClient, 'graficos');

    this.httpClient = httpClient;
  }

  getDataGraphicByYear(ano: Date): Observable<{ labels: string[]; datasets: ChartDataset<'bar'>[] }> {
    const date = formatDateForApi(ano);
    if (!date) {
      throw new Error('Ano inválido.');
    }

    return this.httpClient.get<{ labels: string[]; datasets: ChartDataset<'bar'>[] }>(`${this.backendUrl}/Bar/${date}`);
  }
}
