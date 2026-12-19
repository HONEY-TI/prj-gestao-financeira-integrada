import { Component, ViewChild, inject } from '@angular/core';
import { formatDateForDisplay } from '../../shared/ultils/date.utils';
import { OnInit } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { ReceitasFormComponent } from './receitas-form/receitas.form.component';
import {
  BarraFerramentaBase,
  DataTableComponent,
  AlertComponent,
  ModalFormComponent,
  ModalConfirmComponent,
  AlertType,
} from '../../core/ui';
import { ReceitaDataSet, ReceitaColumns } from '../../model/datatable-config/receitas';
import { IReceita, Action } from '../../model';
import { MenuService, ReceitaService } from '../../services';

@Component({
  selector: 'app-receitas',
  templateUrl: './receitas.component.html',
  styleUrls: ['./receitas.component.scss'],
  standalone: false,
})
export class ReceitasComponent implements BarraFerramentaBase, OnInit, AfterViewInit {
  private menuService = inject(MenuService);
  modalAlert = inject(AlertComponent);
  modalForm = inject(ModalFormComponent);
  modalConfirm = inject(ModalConfirmComponent);
  receitaService = inject(ReceitaService);
  private receitasFormComponent = inject(ReceitasFormComponent);

  @ViewChild(DataTableComponent) dataTable!: DataTableComponent;
  receitasData: ReceitaDataSet[] = [];
  columns = ReceitaColumns;

  ngOnInit(): void {
    this.menuService.setMenuSelecionado(4, false);
  }

  ngAfterViewInit(): void {
    this.initializeDataTable();
  }

  initializeDataTable = () => {
    this.receitaService.getReceitas().subscribe({
      next: (result: IReceita[]) => {
        if (result) {
          this.receitasData = this.parseToReceitaData(result);
          this.dataTable.loadData(this.receitasData);
          this.dataTable.rerender();
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  updateDatatable = () => {
    this.receitaService.getReceitas().subscribe({
      next: (result: IReceita[]) => {
        if (result) {
          this.receitasData = this.parseToReceitaData(result);
          this.dataTable.loadData(this.receitasData);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  parseToReceitaData(receitas: IReceita[]): ReceitaDataSet[] {
    return receitas.map((receita: IReceita) => ({
      id: receita.id ?? 0,
      data: formatDateForDisplay(receita.data) ?? '',
      categoria: receita.categoria?.descricao ?? '',
      descricao: receita.descricao,
      valor: `${receita.valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
    }));
  }

  onClickNovo = () => {
    const modalRef = this.modalForm.modalService.open(ReceitasFormComponent, {
      centered: true,
      keyboard: true,
    });
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.action = Action.Create;
      modalRef.componentInstance.setRefresh(this.updateDatatable);
    });
  };

  onClickEdit = (idReceita: string | number) => {
    const modalRef = this.modalForm.modalService.open(ReceitasFormComponent, {
      centered: true,
      keyboard: true,
    });
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.action = Action.Edit;
      modalRef.componentInstance.setRefresh(this.updateDatatable);
      modalRef.componentInstance.editReceita(idReceita);
    });
  };

  onClickDelete = (idReceita: string | number) => {
    const modalRef = this.modalConfirm.open(
      ModalConfirmComponent,
      `Deseja excluir a receita ${this.dataTable.row.descricao} ?`,
    );
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.setConfirmButton(() => {
        this.receitasFormComponent.deleteReceita(idReceita, () => {
          this.updateDatatable();
        });
      });
    });
  };
}
