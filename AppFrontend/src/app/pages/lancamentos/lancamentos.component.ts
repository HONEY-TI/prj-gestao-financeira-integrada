import { Component, OnInit, ViewChild, inject } from "@angular/core";
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AfterViewInit } from "@angular/core";
import { DespesasFormComponent } from "../despesas/despesas-form/despesas.form.component";
import { ReceitasFormComponent } from "../receitas/receitas-form/receitas.form.component";
import { BarraFerramentaComponent, DataTableComponent, AlertComponent, ModalFormComponent, ModalConfirmComponent, AlertType } from "../../core/ui";
import { LancamentoDataSet, LancamentoColumns, ILancamento, Action } from "../../model";
import { FilterMesAnoService } from "../../services";
import { LancamentoService } from "../../services/lancamentos";
import { MenuService } from "../../shared";
import { formatDateForDisplay } from '../../shared/ultils/date.utils';

@Component({
  selector: 'app-lancamentos',
  templateUrl: './lancamentos.component.html',
  styleUrls: ['./lancamentos.component.scss'],
  standalone: false
})

export class LancamentosComponent implements OnInit, AfterViewInit {
  @ViewChild(BarraFerramentaComponent)
  barraFerramenta!: BarraFerramentaComponent;
  @ViewChild(DataTableComponent)
  dataTable!: DataTableComponent;
  lancamentosData: LancamentoDataSet[] = [];
  columns = LancamentoColumns;
  private menuService: MenuService = inject(MenuService);
  public modalAlert: AlertComponent = inject(AlertComponent);
  public modalForm: ModalFormComponent = inject(ModalFormComponent);
  public modalConfirm: ModalConfirmComponent = inject(ModalConfirmComponent);
  public lancamentoservice: LancamentoService = inject(LancamentoService);
  private despesasFormComponent: DespesasFormComponent = inject(DespesasFormComponent);
  private receitasFormComponent: ReceitasFormComponent = inject(ReceitasFormComponent);
  public filterMesAnoService: FilterMesAnoService = inject(FilterMesAnoService);

  constructor() { }

  public ngOnInit() {
    this.menuService.setMenuSelecionado(5, false);
  }

  public ngAfterViewInit(): void {
    this.initializeDataTable();
  }

  public initializeDataTable = () => {
    this.lancamentoservice.getLancamentosByMesAno(this.filterMesAnoService.dataMesAno)
      .subscribe({
        next: (response: ILancamento[]) => {
          if (response) {
            this.lancamentosData = this.parseToLancamentosData(response);
            this.dataTable.loadData(this.lancamentosData);
            this.barraFerramenta.setOnChangeDataMesAno(this.updateDatatable);
            this.dataTable.rerender();
          }
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        }
      });
  }

  public updateDatatable = () => {
    this.lancamentoservice.getLancamentosByMesAno(this.filterMesAnoService.dataMesAno)
      .subscribe({
        next: (response: ILancamento[]) => {
          if (response) {
            this.lancamentosData = this.parseToLancamentosData(response);
            this.dataTable.loadData(this.lancamentosData);
          }
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        }
      });
  }

  private parseToLancamentosData(lancamentos: ILancamento[]): LancamentoDataSet[] {
    return lancamentos.map((lancamento: ILancamento) => ({
      id: lancamento.idDespesa ?? lancamento.idReceita ?? '',
      data: formatDateForDisplay(lancamento.data) ?? '',
      tipoCategoria: lancamento.tipoCategoria,
      categoria: lancamento.categoria,
      descricao: lancamento.descricao,
      valor: `${lancamento.valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`
    }));
  }

  public onClickEdit = (id: string | number, tipoCategoria: string) => {
    let modalRef: NgbModalRef;
    if (tipoCategoria === 'Despesa') {
      modalRef = this.modalForm.modalService.open(DespesasFormComponent, { centered: true, keyboard: true });
      modalRef.shown.subscribe(() => {
        modalRef.componentInstance.action = Action.Edit;
        modalRef.componentInstance.setRefresh(this.updateDatatable);
        modalRef.componentInstance.editDespesa(id);
      });
    }
    else {
      modalRef = this.modalForm.modalService.open(ReceitasFormComponent, { centered: true, keyboard: true });
      modalRef.shown.subscribe(() => {
        modalRef.componentInstance.action = Action.Edit;
        modalRef.componentInstance.setRefresh(this.updateDatatable);
        modalRef.componentInstance.editReceita(id);
      });
    }
  }

  public onClickDelete = (id: string | number, tipoCategoria: string) => {
    let modalRef: NgbModalRef;
    if (tipoCategoria === 'Despesa') {
      modalRef = this.modalConfirm.open(ModalConfirmComponent, `Deseja excluir a despesa ${this.dataTable.row.descricao} ?`);
      modalRef.shown.subscribe(() => {
        modalRef.componentInstance.setConfirmButton(() => this.despesasFormComponent.deleteDespesa(id, this.updateDatatable));
      });
    }
    else {
      modalRef = this.modalConfirm.open(ModalConfirmComponent, `Deseja excluir a receita ${this.dataTable.row.descricao} ?`);
      modalRef.shown.subscribe(() => {
        modalRef.componentInstance.setConfirmButton(() => this.receitasFormComponent.deleteReceita(id, this.updateDatatable));
      });
    }
  }
}
