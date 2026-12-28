import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgbModalConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalFormComponent } from '..';

class ModalContentComponent {}

describe('ModalFormComponent', () => {
  let component: ModalFormComponent;
  let fixture: ComponentFixture<ModalFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalFormComponent ],
      providers: [NgbModalConfig, NgbModal ],
    });

    fixture = TestBed.createComponent(ModalFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should open modal', () => {
    spyOn(component.modalService, 'open');

    component.open(ModalContentComponent);

    expect(component.modalService.open).toHaveBeenCalled();
    expect(component.modalService.open).toHaveBeenCalledWith(ModalContentComponent, {
      centered: true,
      keyboard: true,
    });
  });

  it('should close modal', () => {
    // Arrange
    spyOn(component.modalService, 'dismissAll');

    // Act
    component.close();

    // Assert
    expect(component.modalService.dismissAll).toHaveBeenCalled();
  });
});
