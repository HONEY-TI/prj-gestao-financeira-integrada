import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { SaldoComponent, BarraFerramentaComponent } from '..';

describe('BarraFerramentaComponent', () => {
  let component: BarraFerramentaComponent;
  let fixture: ComponentFixture<BarraFerramentaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BarraFerramentaComponent],
      imports: [FormsModule, SaldoComponent, HttpClientTestingModule]
    });
    fixture = TestBed.createComponent(BarraFerramentaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should call onClickNovo when clickBtnNovo is called', () => {
    // Arrange
    const onClickNovoSpy = jasmine.createSpy('onClickNovo');
    component.onClickNovo = onClickNovoSpy;

    // Act
    component.clickBtnNovo();

    // Assert
    expect(onClickNovoSpy).toHaveBeenCalled();
  });

  it('should store the selected year as a string and notify consumers once', () => {
    const select = fixture.nativeElement.querySelector('#filterDataAno') as HTMLSelectElement;
    const option = Array.from(select.options).find(
      (item) => item.textContent?.trim() !== component.filterAnoService.dataAno,
    );
    const yearChanges: unknown[] = [];
    const onChangeDataAnoSpy = jasmine.createSpy('onChangeDataAno');
    const onChangeDataMesAnoSpy = jasmine.createSpy('onChangeDataMesAno');
    component.filterAnoService.dataAno$.subscribe((year) => yearChanges.push(year));
    yearChanges.length = 0;
    component.setOnChangeDataAno(onChangeDataAnoSpy);
    component.setOnChangeDataMesAno(onChangeDataMesAnoSpy);

    expect(option).toBeTruthy();
    const selectedYear = option!.textContent!.trim();
    const selectedMonth = component.filterMesAnoService.dataMesAno.slice(5);
    select.value = option!.value;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(component.filterAnoService.dataAno).toBe(selectedYear);
    expect(component.filterMesAnoService.dataMesAno).toBe(`${selectedYear}-${selectedMonth}`);
    expect(yearChanges).toEqual([selectedYear]);
    expect(onChangeDataAnoSpy).toHaveBeenCalledTimes(1);
    expect(onChangeDataMesAnoSpy).toHaveBeenCalledTimes(1);
  });

  it('should update the selected year when the month and year changes', async () => {
    const monthInput = fixture.nativeElement.querySelector('#filterDataMesAno') as HTMLInputElement;
    const yearSelect = fixture.nativeElement.querySelector('#filterDataAno') as HTMLSelectElement;
    const yearOption = Array.from(
      yearSelect.options,
    ).find((item) => item.textContent?.trim() !== component.filterAnoService.dataAno);
    const onChangeDataAnoSpy = jasmine.createSpy('onChangeDataAno');
    const onChangeDataMesAnoSpy = jasmine.createSpy('onChangeDataMesAno');
    component.setOnChangeDataAno(onChangeDataAnoSpy);
    component.setOnChangeDataMesAno(onChangeDataMesAnoSpy);

    expect(yearOption).toBeTruthy();
    const selectedYear = yearOption!.textContent!.trim();
    monthInput.value = `${selectedYear}-04`;
    monthInput.dispatchEvent(new Event('input'));
    monthInput.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.filterMesAnoService.dataMesAno).toBe(`${selectedYear}-04`);
    expect(component.filterAnoService.dataAno).toBe(selectedYear);
    expect(yearSelect.selectedOptions[0]?.textContent?.trim()).toBe(selectedYear);
    expect(onChangeDataAnoSpy).toHaveBeenCalledTimes(1);
    expect(onChangeDataMesAnoSpy).toHaveBeenCalledTimes(1);
  });

  it('should synchronize the initial month and year while preserving the month', () => {
    const currentYear = component.filterAnoService.dataAno;
    const currentMonthYear = component.filterMesAnoService.dataMesAno;

    component.filterAnoService.dataAno = '2024';
    component.filterMesAnoService.dataMesAno = '2023-08';
    component.ngOnInit();

    expect(component.filterMesAnoService.dataMesAno).toBe('2024-08');

    component.filterAnoService.dataAno = currentYear;
    component.filterMesAnoService.dataMesAno = currentMonthYear;
  });

  it('should call window.history.back when clickBtnVoltar is called', () => {
    // Arrange
    const spy = spyOn(window.history, 'back');

    // Act
    component.clickBtnVoltar();

    // Assert
    expect(spy).toHaveBeenCalled();
  });
});