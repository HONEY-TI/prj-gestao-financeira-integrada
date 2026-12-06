import { ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { from, of, throwError } from 'rxjs';
import { ISaldo } from '../../../../model';
import { SaldoComponent } from '../..';
import { FilterAnoService, SaldoService } from '../../../../services';

describe('Unit Test SaldoComponent', () => {
  let component: SaldoComponent;
  let fixture: ComponentFixture<SaldoComponent>;
  let saldoService: SaldoService;
  let filterAnoService: FilterAnoService;

  beforeEach(() => {
    localStorage.removeItem('selectedYear');
    TestBed.configureTestingModule({
      imports: [SaldoComponent, HttpClientTestingModule],
      providers: [SaldoService]
    });
    fixture = TestBed.createComponent(SaldoComponent);
    component = fixture.componentInstance;
    saldoService = TestBed.inject(SaldoService);
    filterAnoService = TestBed.inject(FilterAnoService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize saldo component', fakeAsync(() => {
    // Arrange
    const mockResponse: ISaldo = { saldo: 2.0};
    const spyOnGetSaldoAnual = spyOn(saldoService, 'getSaldoAnual').and.returnValue(from(Promise.resolve(mockResponse)));

    // Act
    component.initialize();
    flush();

    // Assert
    expect(spyOnGetSaldoAnual).toHaveBeenCalled();
    expect(spyOnGetSaldoAnual).toHaveBeenCalledWith(
      new Date(Number(filterAnoService.dataAno), 0, 1)
    );
    expect(component.saldoAnual).toEqual(mockResponse.saldo.toLocaleString('pt-br', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }));
  }));

  it('should try initialize and throws error and set saldo = 0', fakeAsync(() => {
    // Arrange
    const spyOnGetSaldoAnual = spyOn(saldoService, 'getSaldoAnual').and.returnValue(throwError('Erro initialize saldo'));

    // Act
    component.initialize();
    flush();

    // Assert
    expect(spyOnGetSaldoAnual).toHaveBeenCalled();
    expect(spyOnGetSaldoAnual).toHaveBeenCalledWith(
      new Date(Number(filterAnoService.dataAno), 0, 1)
    );
    expect(component.saldoAnual).toEqual(0);
  }));

  it('should handleSaldoMesAno and update saldoMensal ', fakeAsync(() => {
    // Arrange
    const mockResponse: ISaldo =  { saldo : 4.55};
    const mockMesAno = new Date(2024, 5, 1);
    const spyOnGetSaldoByMesAno = spyOn(saldoService, 'getSaldoByMesANo').and.returnValue(from(Promise.resolve(mockResponse)));

    // Act
    component.handleSaldoMesAno(mockMesAno.toDate());
    flush();

    // Assert
    expect(spyOnGetSaldoByMesAno).toHaveBeenCalled();
    expect(spyOnGetSaldoByMesAno).toHaveBeenCalledWith(mockMesAno.toDate());
    expect(component.saldoMensal).toEqual(mockResponse.saldo.toLocaleString('pt-br', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }));
  }));

  it('should try handleSaldoMesAno throws error and set saldoMensal = 0', fakeAsync(() => {
    // Arrange
    const mockMesAno = new Date(2024, 5, 1);
    const spyOnGetSaldoByMesAno = spyOn(saldoService, 'getSaldoByMesANo').and.returnValue(throwError('Erro handleSaldoMesAno'));

    // Act
    component.handleSaldoMesAno(mockMesAno.toDate());
    flush();

    // Assert
    expect(spyOnGetSaldoByMesAno).toHaveBeenCalled();
    expect(spyOnGetSaldoByMesAno).toHaveBeenCalledWith(mockMesAno.toDate());
    expect(component.saldoMensal).toEqual(0);
  }));

  it('shouldhandleSelectMes ', () => {
    // Arrange
    const mes: string = '02' as string;
    const spyOnHandleSaldoMesano = spyOn(component, 'handleSaldoMesAno').and.callThrough();

    // Act
    component.handleSelectMes(mes);

    // Assert
    expect(spyOnHandleSaldoMesano).toHaveBeenCalled();
    expect(spyOnHandleSaldoMesano).toHaveBeenCalledWith(
      new Date(Number(filterAnoService.dataAno), Number(mes) - 1, 1)
    );
    expect(component.filterMesService.selectMonth).toEqual(Number(mes));
  });

  it('should reload annual and monthly balances when the selected year changes', fakeAsync(() => {
    const annualSpy = spyOn(saldoService, 'getSaldoAnual').and.returnValue(of({ saldo: 10 }));
    const monthlySpy = spyOn(saldoService, 'getSaldoByMesANo').and.returnValue(of({ saldo: 4 }));
    const selectedMonth = component.filterMesService.selectMonth;

    filterAnoService.dataAno = '2022';
    flush();

    expect(annualSpy).toHaveBeenCalledWith(new Date(2022, 0, 1));
    expect(monthlySpy).toHaveBeenCalledWith(new Date(2022, selectedMonth - 1, 1));
  }));
});
