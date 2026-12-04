import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, HostListener, inject, OnDestroy, OnInit } from "@angular/core";
import { Subject, distinctUntilChanged, filter, startWith, takeUntil } from "rxjs";
import { ISaldo } from "../../../../model";
import { FilterAnoService, FilterMesService, SaldoService } from "../../../../services";

@Component({
  selector: 'app-saldo',
  standalone: true,
  templateUrl: './saldo.component.html',
  styleUrls: ['./saldo.component.scss'],
  imports: [CommonModule]
})

export class SaldoComponent implements OnInit, OnDestroy {
  saldoAnual: number | string = 0;
  saldoMensal: number | string = 0;
  isMonthDropdownOpen = false;
  saldoAnualNegativo: string = 'text-danger';
  saldoMensalNegativo: string = 'text-danger';
  private readonly destroy$ = new Subject<void>();
  private saldoRequestVersion = 0;
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  constructor(
    private saldoService: SaldoService,
    public filterMesService: FilterMesService,
    private filterAnoService: FilterAnoService) { }
 
  private isSaldoNegativo = (saldo: number): boolean => {
    return saldo < 0;
  }
  
  public ngOnInit(): void {
    this.filterAnoService.dataAno$
      .pipe(
        startWith(this.filterAnoService.dataAno),
        filter((ano) => /^\d{4}$/.test(ano)),
        distinctUntilChanged(),
        takeUntil(this.destroy$))
      .subscribe((ano) => this.initialize(Number(ano)));
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public toggleMonthDropdown(): void {
    this.isMonthDropdownOpen = !this.isMonthDropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  public closeMonthDropdownOnOutsideClick(event: MouseEvent): void {
    const target = event.target;
    if (this.isMonthDropdownOpen && (!(target instanceof Element) || !target.closest('.saldo-month-dropdown'))) {
      this.isMonthDropdownOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  public closeMonthDropdownOnEscape(): void {
    this.isMonthDropdownOpen = false;
  }

  public initialize = (ano?: number): void => {
    const requestVersion = ++this.saldoRequestVersion;
    const anoSelecionado = ano ?? Number(this.filterAnoService.dataAno);
    const mesSelecionado = this.filterMesService.selectMonth;

    this.saldoService.getSaldoAnual(new Date(anoSelecionado, 0, 1))
      .subscribe({
        next: (response: ISaldo) => {
          if (requestVersion === this.saldoRequestVersion && response) {
            this.saldoAnualNegativo = this.isSaldoNegativo(response.saldo) ? 'text-danger' : '';
            this.saldoAnual = response.saldo.toLocaleString('pt-br', {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            });
            this.changeDetectorRef.markForCheck();
          }
        },
        error: () => {
          if (requestVersion === this.saldoRequestVersion) {
            this.saldoAnual = 0;
            this.changeDetectorRef.markForCheck();
          }
        }
      });

    this.handleSaldoMesAno(new Date(anoSelecionado, mesSelecionado - 1, 1));
  }

  public handleSaldoMesAno = (mes: Date): void => {
    const requestVersion = this.saldoRequestVersion;
    this.saldoService.getSaldoByMesANo(mes)
      .subscribe({
        next: (response: ISaldo) => {
          if (requestVersion === this.saldoRequestVersion && response) {
            this.saldoMensalNegativo = this.isSaldoNegativo(response.saldo) ? 'text-danger' : '';
            this.saldoMensal = response.saldo.toLocaleString('pt-br', {
              style: 'currency',
              currency: 'BRL',
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            });
            this.changeDetectorRef.markForCheck();
          }
        },
        error: () => {
          if (requestVersion === this.saldoRequestVersion) {
            this.saldoMensal = 0;
            this.changeDetectorRef.markForCheck();
          }
        }
      });
  }

  public handleSelectMes = (mes: string): void => {
    this.filterMesService.selectMonth = Number(mes);
    this.isMonthDropdownOpen = false;
    this.handleSaldoMesAno(new Date(Number(this.filterAnoService.dataAno), Number(mes) - 1, 1));

  }
}
