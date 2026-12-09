import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { AfterViewInit } from '@angular/core';
import { CategoriasFormComponent } from './categorias-form/categorias.form.component';
import { ICategoria, ITipoCategoria, Action } from '../../model';
import {
  BarraFerramentaBase,
  DataTableComponent,
  AlertComponent,
  ModalFormComponent,
  ModalConfirmComponent,
  AlertType,
  BarraFerramentaComponent,
} from '../../core/ui';
import { MenuService, CategoriaService } from '../../services';
import { CategoriaDataSet, CategoriaColumns } from '../../model/datatable-config/categorias';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.scss'],
  standalone: false,
})
export class CategoriasComponent implements BarraFerramentaBase, OnInit, AfterViewInit {
  private menuService = inject(MenuService);
  modalAlert = inject(AlertComponent);
  modalForm = inject(ModalFormComponent);
  modalConfirm = inject(ModalConfirmComponent);
  categoriaService = inject(CategoriaService);

  @ViewChild(BarraFerramentaComponent) barraFerramenta!: BarraFerramentaComponent;
  @ViewChild(DataTableComponent) dataTable!: DataTableComponent;
  catgoriasData: CategoriaDataSet[] = [];
  columns = CategoriaColumns;
  private dataTableInitialized = false;

  ngOnInit() {
    this.menuService.setMenuSelecionado(2, false);
  }

  ngAfterViewInit(): void {
    if (!this.dataTableInitialized) {
      this.initializeDataTable();
    }
  }

  initializeDataTable = () => {
    this.dataTableInitialized = true;
    this.categoriaService.getCategorias().subscribe({
      next: (response: ICategoria[]) => {
        if (response) {
          this.catgoriasData = this.parseToCategoriaData(response);
          this.dataTable.loadData(this.catgoriasData);
          this.dataTable.rerender();
          this.barraFerramenta.setOnChangeDataAno(this.updateDatatable);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  updateDatatable = () => {
    this.categoriaService.getCategorias().subscribe({
      next: (response: ICategoria[]) => {
        if (response) {
          this.catgoriasData = this.parseToCategoriaData(response);
          this.dataTable.loadData(this.catgoriasData);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  getCategoriasData = () => {
    return this.catgoriasData;
  };

  parseToCategoriaData(categorias: ICategoria[]): CategoriaDataSet[] {
    return categorias.map((categoria: ICategoria) => ({
      id: categoria.id,
      descricao: categoria.descricao,
      tipoCategoria: ITipoCategoria[categoria.idTipoCategoria] as string,
    }));
  }

  onClickNovo = () => {
    const modalRef = this.modalForm.modalService.open(CategoriasFormComponent, {
      centered: true,
      keyboard: true,
    });
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.setAction(Action.Create);
      modalRef.componentInstance.setRefresh(this.updateDatatable);
    });
  };

  onClickEdit = (idCategoria: string | number) => {
    this.categoriaService.getCategoriaById(idCategoria).subscribe({
      next: (categoria: ICategoria) => {
        if (categoria !== undefined && categoria !== null) this.editCategoria(categoria);
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  editCategoria = (categoria: ICategoria) => {
    const modalRef = this.modalForm.modalService.open(CategoriasFormComponent, {
      centered: true,
      keyboard: true,
    });
    modalRef.shown.subscribe(() => {
      modalRef.componentInstance.setAction(Action.Edit);
      modalRef.componentInstance.setRefresh(this.updateDatatable);
      modalRef.componentInstance.setCategoria(categoria);
    });
  };

  onClickDelete = (idCategoria: string | number) => {
    const modalRef = this.modalConfirm.open(
      ModalConfirmComponent,
      `Deseja excluir a categoria ${this.dataTable.row.descricao} ?`,
    );
    modalRef.componentInstance.setConfirmButton(() => this.deleteCategoria(idCategoria));
  };

  deleteCategoria = (idCategoria: string | number) => {
    this.categoriaService.deleteCategoria(idCategoria).subscribe({
      next: (response: unknown) => {
        if (response === true) {
          this.updateDatatable();
          this.modalAlert.open(AlertComponent, 'Categoria excluída com sucesso', AlertType.Success);
        } else {
          this.modalAlert.open(AlertComponent, 'Erro ao excluír categoria', AlertType.Warning);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };
}
