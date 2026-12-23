import { Component, Input, OnInit, inject } from '@angular/core';
import { FilterAnoService, FilterMesAnoService } from '../../../services';
import { BarraFerramentaBase } from './barra-ferramenta.abstract';

@Component({
  selector: 'app-barra-ferramenta',
  templateUrl: './barra-ferramenta.component.html',
  styleUrls: ['./barra-ferramenta.component.scss'],
  standalone: false,
})
export class BarraFerramentaComponent implements BarraFerramentaBase, OnInit {
  filterAnoService = inject(FilterAnoService);
  filterMesAnoService = inject(FilterMesAnoService);

  @Input() onClickNovo: () => void = () => { };
  @Input() btnNovo: boolean = false;
  @Input() dtAno: boolean = false;
  @Input() dtMesAno: boolean = false;

  readonly anos = Array.from({ length: 31 }, (_, i) => new Date().getFullYear() + 5 - i);
  compararAno = (a: unknown, b: unknown): boolean => String(a) === String(b);

  ngOnInit(): void {
    this.synchronizeMonthYear(this.filterAnoService.dataAno);
  }

  abrirSeletor(event: Event): void {
    try {
      (event.target as HTMLInputElement).showPicker();
    } catch {
      // Sem suporte: o campo mantém o comportamento padrão
    }
  }


  onChangeDataAno: () => void = () => { };
  setOnChangeDataAno = (onChangeDataAno: () => void) => {
    this.onChangeDataAno = onChangeDataAno;
  };

  onChangeDataMesAno: () => void = () => { };
  setOnChangeDataMesAno = (onChangeMesAno: () => void) => {
    this.onChangeDataMesAno = onChangeMesAno;
  };

  public onYearInputChange(value: string | number): void {
    const year = String(value).trim();
    if (/^\d{4}$/.test(year)) {
      if (this.filterAnoService.dataAno !== year) {
        this.filterAnoService.dataAno = year;
      }
      this.synchronizeMonthYear(year);
    }
  }

  public onYearFilterChange(): void {
    this.onChangeDataAno();
    this.onChangeDataMesAno();
  }

  public onMonthYearFilterChange(): void {
    const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(this.filterMesAnoService.dataMesAno);
    if (match && this.filterAnoService.dataAno !== match[1]) {
      this.filterAnoService.dataAno = match[1];
      this.onChangeDataAno();
    }

    this.onChangeDataMesAno();
  }

  private synchronizeMonthYear(year: string): void {
    const currentMonthYear = this.filterMesAnoService.dataMesAno;
    const month =
      /^(\d{4})-(0[1-9]|1[0-2])$/.exec(currentMonthYear)?.[2] ??
      String(new Date().getMonth() + 1).padStart(2, '0');
    const synchronizedMonthYear = `${year}-${month}`;

    if (currentMonthYear !== synchronizedMonthYear) {
      this.filterMesAnoService.dataMesAno = synchronizedMonthYear;
    }
  }

  public clickBtnNovo = () => {
    if (this.onClickNovo) {
      this.onClickNovo();
    }
  };

  public clickBtnVoltar = () => {
    window.history.back();
  };
}
