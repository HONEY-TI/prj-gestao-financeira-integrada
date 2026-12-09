import { Component, Input, TemplateRef, Type, inject } from '@angular/core';
import { NgbModalConfig, NgbModal, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-alert-component',
  templateUrl: './alert.component.html',
  standalone: false,
})
export class AlertComponent {
  modalService = inject(NgbModal);
  activeModal = inject(NgbActiveModal);

  @Input() header: string = 'Mensagem';
  @Input() message: string = '';
  alertTypeClass: string = 'alert alert-success mt-2';

  constructor() {
    const config = inject(NgbModalConfig);

    config.backdrop = 'static';
    config.keyboard = true;
  }

  open(content: Type<unknown> | TemplateRef<unknown>, _message: string, typeAlert: AlertType) {
    const modalRef = this.modalService.open(content, { keyboard: true });
    modalRef.componentInstance.alertTypeClass = AlertTypeClass[typeAlert];
    modalRef.componentInstance.message = _message;
    return modalRef;
  }

  close() {
    this.activeModal.close();
  }
}

export enum AlertType {
  Success = 0,
  Warning = 1,
}
const AlertTypeClass: Record<AlertType, string> = {
  0: 'alert alert-success mt-2 bi bi-emoji-smile',
  1: 'alert alert-danger mt-2 bi bi-exclamation-circle',
};
