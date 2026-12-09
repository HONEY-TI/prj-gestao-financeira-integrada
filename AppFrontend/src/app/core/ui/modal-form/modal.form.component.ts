import { Component, TemplateRef, Type, inject } from '@angular/core';
import { NgbModalConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-modal-form',
  template: '',
})
export class ModalFormComponent {
  config = inject(NgbModalConfig);
  modalService = inject(NgbModal);

  constructor() {
    const config = this.config;

    config.backdrop = 'static';
    config.keyboard = true;
  }

  public open(content: Type<unknown> | TemplateRef<unknown>): void {
    this.modalService.open(content, { centered: true, keyboard: true });
  }

  public close(): void {
    this.modalService.dismissAll();
  }
}
