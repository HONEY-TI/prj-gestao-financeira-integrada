import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ComponentFixture, TestBed, fakeAsync, flush } from "@angular/core/testing";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { NgbActiveModal, NgbModalRef } from "@ng-bootstrap/ng-bootstrap";
import { EMPTY, from, throwError } from "rxjs";
import { DespesasFormComponent } from "./despesas-form/despesas.form.component";
import { DespesasComponent } from "./despesas.component";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { DataTableModule } from '../../core/ui/data-table/data-table.component.module';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta/barra-ferramenta.module';
import { LayoutComponent } from '../../core/layout/layout.component';
import { CurrencyMaskModule } from 'ng2-currency-mask';
import { DespesaService, MenuService } from "../../services";
import { AlertComponent, AlertType, ModalConfirmComponent, ModalFormComponent } from "../../core/ui";
import { DespesaDataSet } from "../../model/datatable-config/despesas";
import { IDespesa } from "../../model";
import { formatDateForDisplay } from "../../shared/ultils/date.utils";
import { RouterTestingModule } from '@angular/router/testing';

describe('Unit Test DespesasComponent', () => {
  let component: DespesasComponent;
  let fixture: ComponentFixture<DespesasComponent>;
  let despesaService: DespesaService;
  const mockDespesas: IDespesa[] = [
    { id: 1, data: new Date(), descricao: 'Teste Despesas 1', valor: 1.05, dataVencimento: new Date(), categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 } },
    { id: 2, data: new Date(), descricao: 'Teste Despesas 2', valor: 2.05, dataVencimento: new Date(), categoria: { id: 2, descricao: 'Categoria 2', idTipoCategoria: 1 } },
    { id: 3, data: new Date(), descricao: 'Teste Despesas 3', valor: 3.05, dataVencimento: null, categoria: { id: 4, descricao: 'Categoria 4', idTipoCategoria: 1 } },
    { id: 4, data: new Date(), descricao: 'Teste Despesas 4', valor: 4.44, dataVencimento: null, categoria: { id: 5, descricao: 'Categoria 5', idTipoCategoria: 1 } },
    { id: 5, data: new Date(), descricao: 'Teste Despesas 5', valor: 5.55, dataVencimento: null, categoria: { id: 6, descricao: 'Categoria 6', idTipoCategoria: 1 } },
  ];
  const mockDespesasData: DespesaDataSet[] = [
    { id: 1, data: formatDateForDisplay(new Date()) ?? '', descricao: 'Teste Despesas 1', valor: 'R$ 1.05', dataVencimento: formatDateForDisplay(new Date()) ?? '', categoria: 'Categoria 1' },
    { id: 2, data: formatDateForDisplay(new Date()) ?? '', descricao: 'Teste Despesas 2', valor: 'R$ 2.05', dataVencimento: formatDateForDisplay(new Date()) ?? '', categoria: 'Categoria 2' },
    { id: 3, data: formatDateForDisplay(new Date()) ?? '', descricao: 'Teste Despesas 3', valor: 'R$ 3.05', dataVencimento: '', categoria: 'Categroia 3' }
  ];

  function createModalRef(componentInstance: object = {}) {
    return jasmine.createSpyObj<NgbModalRef>(
      'NgbModalRef',
      ['close', 'dismiss'],
      { shown: EMPTY, componentInstance },
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DespesasComponent],
      imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
        MatSelectModule, CurrencyMaskModule, DataTableModule, BarraFerramentaModule,
        RouterTestingModule,
        LayoutComponent, HttpClientTestingModule, MatDatepickerModule, MatNativeDateModule],
      providers: [MenuService,
        { provide: AlertComponent, useValue: { open: () => { } } },
        { provide: ModalFormComponent, useValue: { modalService: { open: () => { } } } },
        { provide: ModalConfirmComponent, useValue: { open: () => { } } },
        NgbActiveModal, DespesaService, DespesasFormComponent]
    });
    fixture = TestBed.createComponent(DespesasComponent);
    component = fixture.componentInstance;
    component.dataTable = jasmine.createSpyObj('DataTableComponent', ['loadData', 'rerender'], {
      row: { descricao: 'Despesa de teste' }
    });
    component.despesasData = mockDespesasData;
    despesaService = TestBed.inject(DespesaService);
    // Os testes exercitam os métodos diretamente; evitar o ciclo de vida
    // impede uma chamada HTTP real durante a criação do fixture.
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should initializeDataTable', fakeAsync(() => {
    // Arrange
    const spyOnGetDespesas = spyOn(despesaService, 'getDespesas').and.returnValue(from(Promise.resolve(mockDespesas)));

    // Act
    component.initializeDataTable();
    flush();

    // Assert
    expect(spyOnGetDespesas).toHaveBeenCalled();
    expect(component.despesasData.length).toBeGreaterThan(1);
  }));

  it('should initializeDataTable and return empty Datatable', fakeAsync(() => {
    // Arrange
    const errorMessage = 'Fake Message Datatable Despesas Empty';
    const spyOnGetDespesas = spyOn(despesaService, 'getDespesas').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.initializeDataTable();
    flush();

    // Assert
    expect(spyOnGetDespesas).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  }));

  it('should throw error when try to initializeDataTable', () => {
    // Arrange
    const errorMessage = 'Fake Error Message';
    const spyOnGetDespesas = spyOn(despesaService, 'getDespesas').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.initializeDataTable();

    // Assert
    expect(spyOnGetDespesas).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should updateDatatable when is called', fakeAsync(() => {
    // Arrange
    const spyOnGetDespesas = spyOn(despesaService, 'getDespesas').and.returnValue(from(Promise.resolve(mockDespesas)));

    // Act
    component.updateDatatable();
    flush();

    // Assert
    expect(spyOnGetDespesas).toHaveBeenCalled();
    expect(component.despesasData.length).toBeGreaterThan(0);
  }));

  it('should throw error when try to updateDataTable', () => {
    // Arrange
    const errorMessage = 'Fake Error Message';
    const spyOnGetDespesas = spyOn(despesaService, 'getDespesas').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.updateDatatable();

    // Assert
    expect(spyOnGetDespesas).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should open modalForm on onClickNovo', fakeAsync(() => {
    // Arrange
    spyOn(component.modalForm.modalService, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickNovo();
    flush();

    // Assert
    expect(component.modalForm.modalService.open).toHaveBeenCalled();
  }));

  it('should open ModalForm onClickEdit', fakeAsync(() => {
    // Arrange
    spyOn(component.modalForm.modalService, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickEdit(mockDespesas[1].id!);
    flush();

    // Assert
    expect(component.modalForm.modalService.open).toHaveBeenCalled();
  }));

  it('should open Modal Confirm when onClickDelete', () => {
    // Arrange
    spyOn(component.modalConfirm, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickDelete(mockDespesas[0].id!);

    // Assert
    expect(component.modalConfirm.open).toHaveBeenCalled();
  });
});
