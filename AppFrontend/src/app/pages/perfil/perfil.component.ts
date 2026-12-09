import { Component, OnInit, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AlertComponent, AlertType } from '../../core/ui';
import { IUsuario } from '../../model';
import { UsuarioService } from '../../services/usuarios';
import { MenuService } from '../../shared';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss'],
  standalone: false,
})
export class PerfilComponent implements OnInit {
  private menuService = inject(MenuService);
  formbuilder = inject(FormBuilder);
  modalAlert = inject(AlertComponent);
  usuarioService = inject(UsuarioService);

  prefilFrom: FormGroup & IUsuario;

  constructor() {
    this.menuService.setMenuSelecionado(6);
    this.prefilFrom = this.formbuilder.group({}) as FormGroup & IUsuario;
  }

  ngOnInit(): void {
    this.prefilFrom = this.formbuilder.group({
      id: 0,
      email: ['', [Validators.required, Validators.email]],
      nome: ['', [Validators.required]],
      sobreNome: '',
      telefone: ['', [Validators.required]],
    }) as FormGroup & IUsuario;
    this.initialize();
  }

  initialize = () => {
    this.usuarioService.getUsuario().subscribe({
      next: (response: IUsuario) => {
        if (response && response !== undefined && response !== null) {
          this.prefilFrom.patchValue(response);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  };

  onSaveClick() {
    this.usuarioService.putUsuario(this.prefilFrom.getRawValue() as IUsuario).subscribe({
      next: (response: IUsuario) => {
        if (response && response !== undefined && response !== null) {
          this.modalAlert.open(AlertComponent, 'Dados atualizados com Sucesso.', AlertType.Success);
        }
      },
      error: (errorMessage: string) => {
        this.modalAlert.open(AlertComponent, errorMessage, AlertType.Warning);
      },
    });
  }
}
