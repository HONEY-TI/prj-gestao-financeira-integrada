import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { DespesasFormComponent } from './despesas-form/despesas.form.component';
import {
  BarraFerramentaBase,
  DataTableComponent,
  AlertComponent,
  ModalFormComponent,
  ModalConfirmComponent,
  AlertType,
} from '../../core/ui';
import { DespesaDataSet, DespesaColumns } from '../../model/datatable-config/despesas';
import { IDespesa, Action } from '../../model';
import { MenuService, DespesaService } from '../../services';
import { formatDateForDisplay } from '../../shared/ultils/date.utils';

@Component({
  selector: 'app-despesas',
  templateUrl: './despesas.component.html',
  styleUrls: ['./despesas.component.scss'],
  standalone: false,
})
export class DespesasComponent implements BarraFerramentaBase, OnInit, AfterViewInit {
  private menuService = inject(MenuService);
  modalAlert = inject(AlertComponent);
  modalForm = inject(ModalFormComponent);
  modalConfirm = inject(ModalConfirmComponent);
  despesaService = inject(DespesaService);
  private despesasFormComponent = inject(DespesasFormComponent);

  @ViewChild(DataTableComponent) dataTable!: DataTableComponent;
  despesasData: DespesaDataSet[] = [];
  columns = DespesaColumns;

  public ngOnInit(): void {
    this.menuService.setMenuSelecionado(3, false);
  }

  public ngAfterViewInit(): void {
    this.initializeDataTable();
  }

  private parseToDespesasData(despesas: IDespesa[]): DespesaDataSet[] {
    return despesas.map((despesa: IDespesa) => ({
      id: despesa.id ?? 0,
      data: formatDateForDisplay(despesa.data) ?? '',
      categoria: despesa.categoria?.descricao ?? '',
      descricao: despesa.descricao,
      valor: `${despesa.valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      dataVencimento: formatDateForDisplay(despesa.dataVencimento) ?? '',
    }));
  }

  public initializeDataTable = (): void => {
    this.despesaService.getDespesas().subscribe({
      next: (result: IDespesa[]) => {
        if (result) {
          this.despesasData = this.parseToDespesasData(result);
          this.dataTable.loadData(this.despesasData);
          this.dataTable.rerender();
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  public updateDatatable = (): void => {
    this.despesaService.getDespesas().subscribe({
      next: (result: IDespesa[]) => {
        if (result) {
          this.despesasData = this.parseToDespesasData(result);
          this.dataTable.loadData(this.despesasData);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  public onClickNovo = (): void => {
    const modalRef = this.modalForm.modalService.open(DespesasFormComponent, {
      centered: true,
      keyboard: true,
    });
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.action = Action.Create;
      modalRef.componentInstance.setRefresh(this.updateDatatable);
    });
  };

  public onClickEdit = (idDespesa: string | number): void => {
    const modalRef = this.modalForm.modalService.open(DespesasFormComponent, {
      centered: true,
      keyboard: true,
    });
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.action = Action.Edit;
      modalRef.componentInstance.setRefresh(this.updateDatatable);
      modalRef.componentInstance.editDespesa(idDespesa);
    });
  };

  public onClickDelete = (idDespesa: string | number): void => {
    const modalRef = this.modalConfirm.open(
      ModalConfirmComponent,
      `Deseja excluir a despesa ${this.dataTable.row.descricao} ?`,
    );
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.setConfirmButton(() =>
        this.despesasFormComponent.deleteDespesa(idDespesa, this.updateDatatable),
      );
    });
  };
}
