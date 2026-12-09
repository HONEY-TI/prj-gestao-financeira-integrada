import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ComponentFixture, TestBed, fakeAsync, flush } from "@angular/core/testing";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatSelectModule } from "@angular/material/select";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { from, throwError, of } from "rxjs";
import { DespesasFormComponent } from "./despesas.form.component";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CurrencyMaskModule } from 'ng2-currency-mask';
import { DespesaService } from "../../../services";
import { AlertComponent, AlertType } from "../../../core/ui";
import { Action, ICategoria, IDespesa } from "../../../model";
import { formatDateForInput } from "../../../shared/ultils/date.utils";

describe('Unit Test DespesasFormComponent', () => {
  let component: DespesasFormComponent;
  let fixture: ComponentFixture<DespesasFormComponent>;
  let despesaService: DespesaService;
  const mockDespesas: IDespesa[] = [
    { id: 1, data: new Date(), descricao: 'Teste Despesas 1', valor: 1.05, dataVencimento: new Date(), categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 }},
    { id: 2, data: new Date(), descricao: 'Teste Despesas 2', valor: 2.05, dataVencimento: new Date(), categoria: { id: 2, descricao: 'Categoria 2', idTipoCategoria: 1 }},
    { id: 3, data: new Date(), descricao: 'Teste Despesas 3', valor: 3.05, dataVencimento: new Date(), categoria: { id:41, descricao: 'Categoria 4', idTipoCategoria: 1 }},
  ];
  const mockCategorias: ICategoria[] = [
    { id: 1, descricao: 'Teste Categoria Despesas 1', idTipoCategoria: 1 },
    { id: 2, descricao: 'Teste Categoria Despesas 2', idTipoCategoria: 2 }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DespesasFormComponent ],
      imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
        CurrencyMaskModule, HttpClientTestingModule, MatSelectModule, MatDatepickerModule,
        MatNativeDateModule],
      providers: [
        { provide: AlertComponent, useValue: { open: () => {} } },
        NgbActiveModal, DespesaService
      ]
    });
    fixture = TestBed.createComponent(DespesasFormComponent);
    component = fixture.componentInstance;
    despesaService = TestBed.inject(DespesaService);
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should getCategorias ', fakeAsync(() => {
    // Arrange
    const getCategoriasSpy = spyOn(despesaService, 'getDespesasCategorias').and.returnValue(from(Promise.resolve(mockCategorias)));

    // Act
    component.ngOnInit();
    component.getCatgeoriasFromDespesas();
    flush();
    fixture.detectChanges();
    // Assert
    expect(getCategoriasSpy).toHaveBeenCalled();
    expect(component.categorias.length).toBeGreaterThan(1);
  }));

  it('should thorws errro when call getCategorias and open modal alert ', () => {
    // Arrange
    const errorMessage = 'Fake Error Message';
    const getCategoriasSpy = spyOn(despesaService, 'getDespesasCategorias').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.getCatgeoriasFromDespesas();

    // Assert
    expect(getCategoriasSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should Save despesa onSaveClick with Action is Create and show successfully message', fakeAsync(() => {
    // Arrange
    const despesa: IDespesa = {
      id: 0,
      data: new Date(),
      descricao: 'Teste Create Despesas',
      valor: 100.88,
      dataVencimento: null,
      categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 }
    };
    const despesaPostServiceSpy = spyOn(despesaService, 'postDespesa').and.returnValue(of({ message: true }));
    const modalCloseSpy = spyOn(component.activeModal, 'close').and.callThrough();
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');
    spyOn(component, 'onSaveClick').and.callThrough();

    // Act
    component.ngOnInit();
    component.action = Action.Create;
    component.refresh = () => { console.log('Fake Refresh Despesas'); };
    component.despesaForm.patchValue(despesa);
    component.onSaveClick();
    flush();

    // Assert
    expect(despesaPostServiceSpy).toHaveBeenCalledWith(jasmine.objectContaining(despesa));
    expect(modalCloseSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, 'Despesa cadastrada com Sucesso.', AlertType.Success);
  }));

  it('should throws error when try to create despesa and show error message', () => {
    // Arrange
    const errorMessage = 'Fake Error Message Create Despesa' ;
    const despesa: IDespesa = {
      id: 0,
      data: new Date(),
      descricao: 'Teste Create Despesas',
      valor: 100.88,
      dataVencimento: null,
      categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 }
    };
    const despesaPostServiceSpy = spyOn(despesaService, 'postDespesa').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');
    spyOn(component, 'onSaveClick').and.callThrough();

    // Act
    component.ngOnInit();
    component.action = Action.Create;
    component.refresh = () => { console.log('Fake Refresh Despesas'); };
    component.despesaForm.patchValue(despesa);
    component.onSaveClick();

    // Assert
    expect(despesaPostServiceSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should Save despesa onSaveClick with Action is Edit', fakeAsync(() => {
    // Arrange
    const mockDespesa: IDespesa = {
      id: 1,
      data: formatDateForInput(new Date()),
      descricao: 'Teste Edit Despesas',
      valor: 10.58,
      dataVencimento: null,
      categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 1 }
    };
    const despesaPutServiceSpy = spyOn(despesaService, 'putDespesa').and.returnValue(of({ message: true, despesa: mockDespesa }));
    const modalCloseSpy = spyOn(component.activeModal, 'close').and.callThrough();
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');
    spyOn(component, 'onSaveClick').and.callThrough();

    // Act
    component.ngOnInit();
    component.action = Action.Edit;
    component.refresh = () => { console.log('Fake Refresh Despesas'); };
    component.despesaForm.patchValue(mockDespesa);
    component.onSaveClick();
    flush();

    // Assert
    expect(despesaPutServiceSpy).toHaveBeenCalledWith(jasmine.objectContaining(mockDespesa));
    expect(modalCloseSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, 'Despesa alterada com Sucesso.', AlertType.Success);
  }));


  it('should throws error when try to edit despesa and show error message', () => {
    // Arrange
    const errorMessage = 'Fake Error Message Edit Despesa' ;
    const despesa: IDespesa = {
      id: 1,
      data: formatDateForInput(new Date()),
      descricao: 'Teste Edit Despesas',
      valor: 20.42,
      dataVencimento: formatDateForInput(new Date()),
      categoria: { id: 2, descricao: 'Categoria 2', idTipoCategoria: 1 }
    };
    const despesaPutServiceSpy = spyOn(despesaService, 'putDespesa').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');
    spyOn(component, 'onSaveClick').and.callThrough();

    // Act
    component.ngOnInit();
    component.action = Action.Edit;
    component.refresh = () => { console.log('Fake Refresh Despesas'); };
    component.despesaForm.patchValue(despesa);
    component.onSaveClick();

    // Assert
    expect(despesaPutServiceSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should show error message when onClickSave', () => {
    // Arrange
    const errorMessage = Error('Ação não pode ser realizada.');
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.ngOnInit();
    component.action = undefined;
    component.onSaveClick();

    // Assert
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage.message, AlertType.Warning);
  });

  it('should execute editDespesa and setFormDespesas', fakeAsync(() => {
    // Arrange
    const mockDespesa: IDespesa = mockDespesas[0];
    const mockResponse: unknown =  mockDespesa;
    const getDespesasById = spyOn(despesaService, 'getDespesaById').and.returnValue(from(Promise.resolve(mockResponse)));
    const editDespesa = spyOn(component, 'editDespesa').and.callThrough();

    // Act
    component.editDespesa(mockDespesa.id!);
    flush();

    // Assert
    expect(getDespesasById).toHaveBeenCalled();
    expect(editDespesa).toHaveBeenCalled();
    expect(editDespesa).toHaveBeenCalledWith(mockDespesa.id!);
  }));

  it('should throws error on editDespesa', fakeAsync(() => {
    // Arrange
    const errorMessage = 'Fake Error Message Edit Despesa';
    const mockDespesa: IDespesa = mockDespesas[1];
    const getDespesasById = spyOn(despesaService, 'getDespesaById').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.editDespesa(mockDespesa.id!);
    flush();

    // Assert
    expect(getDespesasById).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  }));

  it('should  deleteDespesa and open modal alert success', fakeAsync(() => {
    // Arrange
    const mockResponse = true;
    const getDeleteDespesa = spyOn(despesaService, 'deleteDespesa').and.returnValue(from(Promise.resolve(mockResponse)));
    spyOn(component.modalAlert, 'open');

    // Act
    component.deleteDespesa(mockDespesas[1].id!, () => { console.log('Fake Call Back'); });
    flush();

    // Assert
    expect(getDeleteDespesa).toHaveBeenCalled();
    expect(component.modalAlert.open).toHaveBeenCalled();
    expect(component.modalAlert.open).toHaveBeenCalledWith(AlertComponent, 'Despesa excluída com sucesso', AlertType.Success);
  }));

  it('should try to deleteDespesa and open modal alert warning', fakeAsync(() => {
    // Arrange
    const mockResponse = false;
    const getDeleteDespesa = spyOn(despesaService, 'deleteDespesa').and.returnValue(from(Promise.resolve(mockResponse)));
    spyOn(component.modalAlert, 'open');

    // Act
    component.deleteDespesa(mockDespesas[2].id!, () => { console.log('Fake Call Back'); });
    flush();

    // Assert
    expect(getDeleteDespesa).toHaveBeenCalled();
    expect(component.modalAlert.open).toHaveBeenCalled();
    expect(component.modalAlert.open).toHaveBeenCalledWith(AlertComponent, 'Erro ao excluír despesa', AlertType.Warning);
  }));

  it('should throws error when try to deleteDespesa and open modal alert warning', fakeAsync(() => {
    // Arrange
    const errorMessage = 'Fake Error Message Delete Despesa';
    const spyOnDeleteDespesa = spyOn(despesaService, 'deleteDespesa').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.deleteDespesa(mockDespesas[1].id!, () => { console.log('Fake Call Back'); });
    flush();

    // Assert
    expect(spyOnDeleteDespesa).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  }));

});
