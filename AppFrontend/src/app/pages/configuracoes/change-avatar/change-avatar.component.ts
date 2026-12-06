import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { AlertComponent, AlertType } from '../../../core/ui';
import { ImagemPerfilService } from '../../../services/imagem-perfil';

@Component({
  selector: 'app-change-avatar',
  templateUrl: './change-avatar.component.html',
  styleUrls: ['./change-avatar.component.scss'],
  standalone: false
})

export class ChangeAvatarComponent implements OnInit {
  @Input()
  handleAvatarUploaded!: (event: Event) => void;
  formAvatar: FormGroup;
  file: File | null = null;
  fileLoaded = false;
  public urlPerfilImage: string = '../../../../assets/perfil_static.png';

  constructor(
    public imagemPerfilService: ImagemPerfilService,
    public modalAlert: AlertComponent
  ) {
    this.formAvatar = new FormGroup({
      uploadPhoto: new FormControl(null),
    });
  }

  ngOnInit(): void {
    this.initialize();
  }

  initialize = (): void => {
    this.imagemPerfilService.getImagemPerfilUsuario()
      .subscribe({
        next: (response: ArrayBuffer) => {
        if (response && response.byteLength > 0 && response.byteLength > 1) {
            const blob = new Blob([response], { type: 'image/png' });
            this.urlPerfilImage = URL.createObjectURL(blob);
          } else {
            this.urlPerfilImage = '../../../../assets/perfil_static.png';
          }
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        }
      });
  }

  handleAvatarUpload = (event: any): void => {
    const uploadedFile = event.target.files?.[0];
    if (uploadedFile) {
      this.file = uploadedFile;
      this.urlPerfilImage = URL.createObjectURL(uploadedFile);
      this.fileLoaded = true;
    }
  }

  handleImagePerfil = (): void => {
    if (this.file === null) {
      this.modalAlert.open(AlertComponent, 'É preciso carregar uma nova imagem!', AlertType.Warning);
      return;
    }

    const file = this.file;
    this.imagemPerfilService.updateImagemPerfilUsuario(file)
      .subscribe({
        next: (response: ArrayBuffer) => {
          // O endpoint só responde com sucesso depois de persistir os bytes no banco.
          this.file = null;
          this.fileLoaded = false;

          if (response && response.byteLength > 0) {
            const blob = new Blob([response], { type: file.type || 'image/png' });
            this.urlPerfilImage = URL.createObjectURL(blob);
          }

          this.modalAlert.open(
            AlertComponent,
            'Imagem de perfil usuário alterada com sucesso!',
            AlertType.Success
          );
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        }
      });
  }

  handleDeleteImagePerfil = (): void => {
    const defaultImageBuffer = new ArrayBuffer(1);
    const defaultFile = new File([defaultImageBuffer], '../../../../assets/perfil_static.png', { type: 'image/png' });

    this.imagemPerfilService.updateImagemPerfilUsuario(defaultFile)
      .subscribe({
        next: (response: ArrayBuffer) => {
          this.file = null;
          this.fileLoaded = false;
          const blobResponse = new Blob([response], { type: 'image/png' });
          this.urlPerfilImage = URL.createObjectURL(blobResponse);
          this.modalAlert.open(
            AlertComponent,
            'Imagem de perfil resetada para padrão!',
            AlertType.Success
          );
        },
        error: (errorMessage: string) => {
          this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
        }
      });
  };
}
