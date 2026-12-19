import { Component, TemplateRef, Type, inject } from '@angular/core';
import { NgbModalConfig, NgbModal, NgbActiveModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modal-confirm',
  templateUrl: './modal.confirm.component.html',
})
export class ModalConfirmComponent {
  modalService = inject(NgbModal);
  activeModal = inject(NgbActiveModal);

  header: string = 'Mensagem';
  message: string = '';
  onClickConfirm: () => void = () => {};

  constructor() {
    const config = inject(NgbModalConfig);

    config.backdrop = 'static';
    config.keyboard = true;
  }

  public open(content: Type<unknown> | TemplateRef<unknown>, _message: string): NgbModalRef {
    const modalRef = this.modalService.open(content, { keyboard: true });
    modalRef.componentInstance.message = _message;
    return modalRef;
  }

  public close(): void {
    this.modalService.dismissAll();
  }

  public setConfirmButton(_confirm: () => void): void {
    this.onClickConfirm = () => {
      _confirm();
      this.activeModal.close();
    };
  }
}
