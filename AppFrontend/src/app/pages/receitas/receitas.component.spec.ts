import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ComponentFixture, TestBed, fakeAsync, flush } from "@angular/core/testing";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { from, throwError } from "rxjs";
import { ReceitasFormComponent } from "./receitas-form/receitas.form.component";
import { ReceitasComponent } from "./receitas.component";
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { DataTableModule } from '../../core/ui/data-table/data-table.component.module';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module';
import { LayoutComponent } from '../../core/layout/layout.component';
import { CurrencyMaskModule } from 'ng2-currency-mask';
import { MenuService, ReceitaService } from "../../services";
import { AlertComponent, AlertType, DataTableComponent, ModalConfirmComponent, ModalFormComponent } from "../../core/ui";
import { ReceitaDataSet } from "../../model/datatable-config/receitas";
import { IReceita } from "../../model";
import { formatDateForDisplay } from "../../shared/ultils/date.utils";
import { RouterTestingModule } from '@angular/router/testing';

describe('Unit Test ReceitasComponent', () => {
  let component: ReceitasComponent;
  let fixture: ComponentFixture<ReceitasComponent>;
  let receitaService: ReceitaService;
  const mockReceitas: IReceita[] = [
    { id: 1, data: new Date(), descricao: 'Teste Receitas 1', valor: 1.05, categoria: { id: 1, descricao: 'Categoria 1', idTipoCategoria: 2 } },
    { id: 2, data: new Date(), descricao: 'Teste Receitas 2', valor: 2.05, categoria: { id: 2, descricao: 'Categoria 2', idTipoCategoria: 2 } },
    { id: 3, data: new Date(), descricao: 'Teste Receitas 3', valor: 3.05, categoria: { id: 4, descricao: 'Categoria 4', idTipoCategoria: 2 } },
  ];
  const mockReceitasData: ReceitaDataSet[] = [
    { id: 1, data: formatDateForDisplay(new Date()) ?? '', descricao: 'Teste Receitas 1', valor: 'R$ 1.05', categoria: 'Categoria 1' },
    { id: 2, data: formatDateForDisplay(new Date()) ?? '', descricao: 'Teste Receitas 2', valor: 'R$ 2.05', categoria: 'Categoria 2' },
    { id: 3, data: formatDateForDisplay(new Date()) ?? '', descricao: 'Teste Receitas 3', valor: 'R$ 3.05', categoria: 'Categroia 3' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReceitasComponent, ],
      imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
        MatSelectModule, CurrencyMaskModule, DataTableModule, BarraFerramentaModule,
        RouterTestingModule,
        LayoutComponent, HttpClientTestingModule, MatDatepickerModule, MatNativeDateModule],
      providers: [MenuService, AlertComponent, ModalFormComponent, ModalConfirmComponent, NgbActiveModal,
        ReceitaService, ReceitasFormComponent]
    });
    fixture = TestBed.createComponent(ReceitasComponent);
    component = fixture.componentInstance;
    component.dataTable = jasmine.createSpyObj('DataTableComponent', ['loadData', 'rerender'], {
      row: { descricao: 'Receita de teste' }
    });
    receitaService = TestBed.inject(ReceitaService);
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should initializeDataTable', fakeAsync(() => {
    // Arrange
    const spyOnGetReceitas = spyOn(receitaService, 'getReceitas').and.returnValue(from(Promise.resolve(mockReceitas)));

    // Act
    component.initializeDataTable();
    flush();

    // Assert
    expect(spyOnGetReceitas).toHaveBeenCalled();
    expect(component.receitasData.length).toBeGreaterThan(1);
  }));

  it('should initializeDataTable and return empty Datatable', fakeAsync(() => {
    // Arrange
    const errorMessage = 'Fake Error Message Empty DataTable Receitas';
    const spyOnGetReceitas = spyOn(receitaService, 'getReceitas').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.initializeDataTable();
    flush();

    // Assert
    expect(spyOnGetReceitas).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  }));

  it('should throw error when try to initializeDataTable', () => {
    // Arrange
    const errorMessage = 'Fake Error Message initialize DataTable Receitas';
    const spyOnGetReceitas = spyOn(receitaService, 'getReceitas').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.initializeDataTable();

    // Assert
    expect(spyOnGetReceitas).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });


  it('should updateDatatable when is called', fakeAsync(() => {
    // Arrange
    const spyOnGetReceitas = spyOn(receitaService, 'getReceitas').and.returnValue(from(Promise.resolve(mockReceitas)));


    // Act
    component.updateDatatable();
    flush();

    // Assert
    expect(spyOnGetReceitas).toHaveBeenCalled();
    expect(component.receitasData.length).toBeGreaterThan(0);
  }));

  it('should throw error when try to updateDataTable', () => {
    // Arrange
    const errorMessage = 'Fake Error Message Recitas UpdateDataTable';
    const spyOnGetReceitas = spyOn(receitaService, 'getReceitas').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.updateDatatable();

    // Assert
    expect(spyOnGetReceitas).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should open modalForm on onClickNovo', fakeAsync(() => {
    // Arrange
    const modalRef = { shown: { subscribe: () => {} }, componentInstance: {} } as any;
    spyOn(component.modalForm.modalService, 'open').and.returnValue(modalRef);

    // Act
    component.onClickNovo();
    flush();

    // Assert
    expect(component.modalForm.modalService.open).toHaveBeenCalled();
  }));

  it('should open modalform onClickEdit', () => {
    // Arrange
    const modalRef = { shown: { subscribe: () => {} }, componentInstance: {} } as any;
    spyOn(component.modalForm.modalService, 'open').and.returnValue(modalRef);

    // Act
    component.onClickEdit(mockReceitas[0].id!);

    // Assert
    expect(component.modalForm.modalService.open).toHaveBeenCalled();
  });

  it('should open Modal Confirm when onClickDelete', () => {
    // Arrange
    const modalRef = { shown: { subscribe: () => {} }, componentInstance: {} } as any;
    spyOn(component.modalConfirm, 'open').and.returnValue(modalRef);

    // Act
    component.onClickDelete(mockReceitas[0].id!);

    // Assert
    expect(component.modalConfirm.open).toHaveBeenCalled();
  });

});
