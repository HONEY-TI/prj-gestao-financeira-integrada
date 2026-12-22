import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataTableModule } from './data-table.component.module';
import { DataTableComponent, DataTableRow } from '..';

describe('Unit Test DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;
  const mockData: DataTableRow[] = [
    { id: 1, descricao: 'Teste 1' },
    { id: 2, descricao: 'Teste 2' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataTableComponent],
      imports: [DataTableModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    component.columns = [
      { title: 'ID', data: 'id' },
      { title: 'Name', data: 'name' },
    ];
    component.data = mockData;
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should call editAction when handleAction is called with "edit"', () => {
    // Arrangte
    const fakeId: number = 1;
    component.editAction = jasmine.createSpy('editAction');

    // Act
    component.handleAction('edit', fakeId, mockData[0], 'Despesa');

    // Assert
    expect(component.editAction).toHaveBeenCalledWith(fakeId, 'Despesa');
  });

  it('should call deleteAction when handleAction is called with "delete"', () => {
    // Arrange
    const fakeId: number = 1;
    component.deleteAction = jasmine.createSpy('deleteAction');

    // Act
    component.handleAction('delete', fakeId, mockData[0], 'Receita');

    // Assert
    expect(component.deleteAction).toHaveBeenCalledWith(fakeId, 'Receita');
  });


  it('should call rerender without dtElement', () => {
    // Arrange
    // Act
    const spyRerender = spyOn(component, 'rerender').and.callThrough();
    component.rerender();

    // Assert
    expect(spyRerender).toHaveBeenCalled();
  });

  it('should call refresh and fill property data ', () => {
    // Arrange
    const mockData = [
      { id: 1, name: 'Teste Refresh 1' },
      { id: 2, name: 'Teste Refresh 2' },
    ];

    // Act
    component.loadData(mockData);

    // Assert
    expect(component.data).not.toBeNull();
    expect(component.data).toEqual(mockData);
  });
});
