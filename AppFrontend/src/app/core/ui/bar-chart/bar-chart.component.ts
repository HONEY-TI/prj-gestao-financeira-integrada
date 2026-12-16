import { ChangeDetectorRef, Component, Input, OnInit, ViewChild, inject } from '@angular/core';
import { ChartData, ChartDataset, ChartOptions } from 'chart.js';
import { BaseChartDirective, NgChartsModule } from 'ng2-charts';
import DataLabelsPlugin from 'chartjs-plugin-datalabels';
import { ViewportRuler } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.scss'],
  imports: [NgChartsModule],
  standalone: true,
})
export class BarChartComponent implements OnInit {
  private viewportRuler = inject(ViewportRuler);
  private cdr = inject(ChangeDetectorRef);

  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;
  @Input() datasets: ChartDataset<'bar'>[] = [];
  private resizeTimeout: ReturnType<typeof setTimeout> | undefined;

  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          font: {
            size: 14,
          },
        },
      },
      datalabels: {
        font: {
          size: 8,
        },
        anchor: 'end',
        align: 'end',
        formatter: (value: number) => {
          return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }).format(value);
        },
      },
      tooltip: {
        callbacks: {
          label: function (context: { dataset: { label?: string }; parsed: { y: number | null } }) {
            let label = context.dataset.label || '';

            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
  };

  public barChartType = 'bar' as const;
  public barChartPlugins = [DataLabelsPlugin];

  public barChartData: ChartData<'bar'> = {
    labels: [
      'Janeiro',
      'Fevereiro',
      'Março',
      'Abril',
      'Maio',
      'Junho',
      'Julho',
      'Agosto',
      'Setembro',
      'Outubro',
      'Novembro',
      'Dezembro',
    ],
    datasets: this.datasets,
  };

  public chartClicked(event: object): void { void event; }

  public chartHovered(event: object): void { void event; }

  public loadBarChart(lables: (string | number)[], datasetes: ChartDataset<'bar'>[]): void {
    this.barChartData.labels = lables;
    this.barChartData.datasets = datasetes;
    this.chart?.update();
  }

  public updateBarChart(datasetes: ChartDataset<'bar'>[]): void {
    this.barChartData.datasets = datasetes;
    this.chart?.update();
  }

  ngOnInit(): void {
    this.checkWindowSize();
    window.addEventListener('resize', () => {
      clearTimeout(this.resizeTimeout);
      this.resizeTimeout = setTimeout(() => {
        this.checkWindowSize();
      }, 100);
    });
  }

  private checkWindowSize(): void {
    const windowWidth = this.viewportRuler.getViewportSize().width;
    this.barChartOptions.indexAxis = windowWidth < 653 ? 'y' : undefined;
    this.cdr.detectChanges();
    this.chart?.render();
    this.chart?.update();
  }
}
