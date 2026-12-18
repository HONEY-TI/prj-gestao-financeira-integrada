import { Component, Input, inject } from '@angular/core';
import { FilterAnoService, FilterMesAnoService } from '../../../services';
import { BarraFerramentaBase } from './barra-ferramenta.abstract';

@Component({
  selector: 'app-barra-ferramenta',
  templateUrl: './barra-ferramenta.component.html',
  styleUrls: ['./barra-ferramenta.component.scss'],
  standalone: false,
})
export class BarraFerramentaComponent implements BarraFerramentaBase {
  filterAnoService = inject(FilterAnoService);
  filterMesAnoService = inject(FilterMesAnoService);

  @Input() onClickNovo: () => void = () => { };
  @Input() btnNovo: boolean = false;
  @Input() dtAno: boolean = false;
  @Input() dtMesAno: boolean = false;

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
      this.filterAnoService.dataAno = year;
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
