import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { ISaldo } from "../../../../model";
import { FilterMesService, SaldoService } from "../../../../services";

@Component({
  selector: 'app-saldo',
  standalone: true,
  templateUrl: './saldo.component.html',
  styleUrls: ['./saldo.component.scss'],
  imports: [CommonModule]
})

export class SaldoComponent implements OnInit {
  saldoAnual: number | string = 0;
  saldoMensal: number | string = 0;
  saldoAnualNegativo: string = 'text-danger';
  saldoMensalNegativo: string = 'text-danger';

  constructor(private saldoService: SaldoService, public filterMesService: FilterMesService) { }
 
  private isSaldoNegativo = (saldo: number): boolean => {
    return saldo < 0;
  }
  
  public ngOnInit(): void {
    this.initialize();
  }

  public initialize = (): void => {
    this.saldoService.getSaldoAnual(new Date(new Date().getFullYear(), 0, 1))
      .subscribe({
        next: (response: ISaldo) => {
          if (response && response !== undefined && response !== null) {
            this.saldoAnualNegativo = this.isSaldoNegativo(response.saldo) ? 'text-danger' : '';
            this.saldoAnual = response.saldo.toLocaleString('pt-br', {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            });
          }
        },
        error: () => {
          this.saldoAnual = 0;
        }
      });

    this.handleSaldoMesAno(this.filterMesService.dayJs);
  }

  public handleSaldoMesAno = (mes: Date): void => {
    this.saldoService.getSaldoByMesANo(mes)
      .subscribe({
        next: (response: ISaldo) => {
          if (response && response !== undefined && response !== null) {
            this.saldoMensalNegativo = this.isSaldoNegativo(response.saldo) ? 'text-danger' : '';
            this.saldoMensal = response.saldo.toLocaleString('pt-br', {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            });
          }
        },
        error: () => {
          this.saldoMensal = 0;
        }
      });
  }

  public handleSelectMes = (mes: string): void => {
    this.filterMesService.selectMonth = Number(mes);
    this.handleSaldoMesAno(new Date(new Date().getFullYear(), Number(mes) - 1, 1));

  }
}
