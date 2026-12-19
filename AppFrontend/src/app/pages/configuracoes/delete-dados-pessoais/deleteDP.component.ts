import { Component, inject } from '@angular/core';
import { AlertComponent, ModalConfirmComponent, AlertType } from '../../../core/ui';

@Component({
  selector: 'app-delete-dados-pessoais',
  templateUrl: './deleteDP.component.html',
  styleUrls: ['./deleteDP.component.scss'],
  standalone: false,
})
export class DeleteDPComponent {
  modalAlert = inject(AlertComponent);
  modalConfirm = inject(ModalConfirmComponent);

  aceiteDados: boolean = false;

  public handledeleteDadosPessoais(): void {
    if (!this.aceiteDados) return;
    const modalRef = this.modalConfirm.open(
      ModalConfirmComponent,
      `Deseja aceitar a exclusão dos dados pessoais ?`,
    );
    modalRef.componentInstance.setConfirmButton(() => this.deleteDadosPessoais());
  }

  private deleteDadosPessoais(): void {
    this.modalAlert.open(
      AlertComponent,
      'Dados pessoais excluídos com sucesso!',
      AlertType.Success,
    );
  }
}
