import { Component, ViewChild, OnInit, inject } from '@angular/core';
import {
  BarraFerramentaComponent,
  BarChartComponent,
  AlertComponent,
  AlertType,
} from '../../core/ui';
import { MenuService, FilterAnoService, DashboardService } from '../../services';
import { dateFromYear } from '../../shared/ultils/date.utils';
import { ChartDataset } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: false,
})
export class DashboardComponent implements OnInit {
  menuService = inject(MenuService);
  dashboardService = inject(DashboardService);
  modalAlert = inject(AlertComponent);
  private filterAnoService = inject(FilterAnoService);

  @ViewChild(BarraFerramentaComponent) barraFerramenta!: BarraFerramentaComponent;
  @ViewChild(BarChartComponent) baseChart!: BarChartComponent;
  barChartDatasets: ChartDataset<'bar'>[] = [];
  barChartLabels: string[] = [];

  ngOnInit() {
    this.menuService.setMenuSelecionado(1);
  }

  constructor() {
    this.initializeChart();
  }

  initializeChart = () => {
    this.dashboardService
      .getDataGraphicByYear(dateFromYear(this.filterAnoService.dataAno))
      .subscribe({
        next: (response) => {
          if (response) {
            this.barChartLabels = response.labels;
            this.barChartDatasets = response.datasets;
            this.baseChart.loadBarChart(response.labels, response.datasets);
            this.barraFerramenta.setOnChangeDataAno(this.updateChart);
          }
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        },
      });
  };

  updateChart = () => {
    this.dashboardService
      .getDataGraphicByYear(dateFromYear(this.filterAnoService.dataAno))
      .subscribe({
        next: (response) => {
          if (response) {
            this.barChartDatasets = response.datasets;
            this.baseChart.updateBarChart(response.datasets);
          }
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        },
      });
  };
}
