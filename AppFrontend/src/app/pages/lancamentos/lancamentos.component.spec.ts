import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ComponentFixture, TestBed, fakeAsync, flush } from "@angular/core/testing";
import { NgbActiveModal, NgbModalRef } from "@ng-bootstrap/ng-bootstrap";
import { EMPTY, from, throwError } from "rxjs";
import { DespesasFormComponent } from "../despesas/despesas-form/despesas.form.component";
import { ReceitasFormComponent } from "../receitas/receitas-form/receitas.form.component";
import { LancamentosComponent } from "./lancamentos.component";
import { DataTableModule } from '../../core/ui/data-table/data-table.component.module';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta/barra-ferramenta.module';
import { LayoutComponent } from '../../core/layout/layout.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FilterMesAnoService, LancamentoService, MenuService } from "../../services";
import { AlertComponent, AlertType, ModalConfirmComponent, ModalFormComponent } from "../../core/ui";
import { LancamentoDataSet } from "../../model/datatable-config/lancamentos";
import { ILancamento } from "../../model";
import { formatDateForInput } from "../../shared/ultils/date.utils";
import { RouterTestingModule } from '@angular/router/testing';
import { BarraFerramentaComponent } from '../../core/ui';

describe('Unit Test LancamentosComponent', () => {
  let component: LancamentosComponent;
  let fixture: ComponentFixture<LancamentosComponent>;
  let lancamentoService: LancamentoService;
  const mockLancamentos: ILancamento[] = [
    { id: 1, idDespesa: 1, idReceita: 0, data: formatDateForInput(new Date()), tipoCategoria: 'Despesa', categoria: 'Tipo Catgeoria 1', descricao: 'Teste Descrição categoria 1', valor: 50.98 },
    { id: 2, idDespesa: 0, idReceita: 1, data: formatDateForInput(new Date()), tipoCategoria: 'Receita', categoria: 'Tipo Catgeoria 2', descricao: 'Teste Descrição categoria 2', valor: 100.41 },
  ];
  const mockLancamentosData: LancamentoDataSet[] = [
    { id: 1, data: formatDateForInput(new Date()), tipoCategoria: 'Despesa', categoria: 'Tipo Catgeoria 1', descricao: 'Teste Descrição categoria 1', valor: 'R$ 50.98' },
    { id: 1, data: formatDateForInput(new Date()), tipoCategoria: 'Receita', categoria: 'Tipo Catgeoria 2', descricao: 'Teste Descrição categoria 2', valor: 'R$ 100.41' },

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
      declarations: [LancamentosComponent],
      imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
        DataTableModule, BarraFerramentaModule, LayoutComponent, RouterTestingModule, HttpClientTestingModule],
      providers: [MenuService,
        { provide: AlertComponent, useValue: { open: () => { } } },
        { provide: ModalFormComponent, useValue: { modalService: { open: () => { } } } },
        { provide: ModalConfirmComponent, useValue: { open: () => { } } },
        NgbActiveModal, FilterMesAnoService, DespesasFormComponent, ReceitasFormComponent]
    });
    fixture = TestBed.createComponent(LancamentosComponent);
    component = fixture.componentInstance;
    lancamentoService = TestBed.inject(LancamentoService);
    component.dataTable = jasmine.createSpyObj('DataTableComponent', ['loadData', 'rerender'], {
      row: { descricao: 'Lançamento de teste' }
    });
    component.barraFerramenta = {
      filterMesAnoService: TestBed.inject(FilterMesAnoService),
      setOnChangeDataMesAno: () => { }
    } as unknown as BarraFerramentaComponent;
    component.lancamentosData = mockLancamentosData;
    // Os testes exercitam os métodos diretamente; não iniciar o ciclo de vida
    // evita uma requisição HTTP durante a criação do fixture.
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should initializeDataTable', fakeAsync(() => {
    // Arrange
    const getLancamntosByMesAnoSpy = spyOn(lancamentoService, 'getLancamentosByMesAno').and.returnValue(from(Promise.resolve(mockLancamentos)));

    // Act
    component.initializeDataTable();
    flush();

    // Assert
    expect(getLancamntosByMesAnoSpy).toHaveBeenCalled();
    console.log('Pode Ocorrer erro nesta assertividade por conta da data');
    expect(getLancamntosByMesAnoSpy).toHaveBeenCalledWith(component.filterMesAnoService.dataMesAno);
    expect(component.lancamentosData.length).toBeGreaterThan(1);
  }));

  it('should throws error when initializeDataTable and show modal alert', fakeAsync(() => {
    // Arrange
    const errorMessage = 'Fake Error Message';
    const getLancamntosByMesAnoSpy = spyOn(lancamentoService, 'getLancamentosByMesAno').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.initializeDataTable();
    flush();

    // Assert
    expect(getLancamntosByMesAnoSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  }));

  it('should updateDatatable when is called', fakeAsync(() => {
    // Arrange
    const mockDAtaMesAno = new Date().toISOString();
    const getLancamntosByMesAnoSpy = spyOn(lancamentoService, 'getLancamentosByMesAno').and.returnValue(from(Promise.resolve(mockLancamentos)));

    // Act
    component.barraFerramenta.filterMesAnoService.dataMesAno = mockDAtaMesAno;
    component.updateDatatable();
    flush();

    // Assert
    expect(getLancamntosByMesAnoSpy).toHaveBeenCalled();
    expect(getLancamntosByMesAnoSpy).toHaveBeenCalledWith(mockDAtaMesAno);
    expect(component.lancamentosData.length).toBeGreaterThan(0);
  }));

  it('should throw error when try to updateDataTable', () => {
    // Arrange
    const errorMessage = 'Fake Error Message Lançamentos UpdateDataTable';
    const getLancamntosByMesAnoSpy = spyOn(lancamentoService, 'getLancamentosByMesAno').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.updateDatatable();

    // Assert
    expect(getLancamntosByMesAnoSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should open modalform Despesa onClickEdit', () => {
    // Arrange
    spyOn(component.modalForm.modalService, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickEdit(1, 'Despesa');

    // Assert
    expect(component.modalForm.modalService.open).toHaveBeenCalled();
  });

  it('should open modalform Receita onClickEdit', () => {
    // Arrange
    spyOn(component.modalForm.modalService, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickEdit(1, 'Receita');

    // Assert
    expect(component.modalForm.modalService.open).toHaveBeenCalled();
  });

  it('should open Modal Confirm Despesa when onClickDelete', () => {
    // Arrange
    spyOn(component.modalConfirm, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickDelete(1, 'Despesa');

    // Assert
    expect(component.modalConfirm.open).toHaveBeenCalled();
  });

  it('should open Modal Confirm Receita when onClickDelete', () => {
    // Arrange
    spyOn(component.modalConfirm, 'open').and.returnValue(createModalRef());

    // Act
    component.onClickDelete(1, 'Receita');

    // Assert
    expect(component.modalConfirm.open).toHaveBeenCalled();
  });
});
