import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertComponent, AlertType } from '../../../core/ui';
import { ICategoria, Action } from '../../../model';
import { CategoriaService } from '../../../services';

@Component({
  selector: 'app-categorias-form',
  templateUrl: './categorias.form.component.html',
  styleUrls: ['./categorias.form.component.scss'],
  standalone: false,
})
export class CategoriasFormComponent implements OnInit {
  formbuilder = inject(FormBuilder);
  modalAlert = inject(AlertComponent);
  activeModal = inject(NgbActiveModal);
  categoriaService = inject(CategoriaService);

  categoriatForm!: FormGroup & ICategoria;
  setCategoria(categoria: ICategoria): void {
    this.categoriatForm.patchValue(categoria);
  }

  private action: Action = Action.Create;
  setAction(_action: Action) {
    this.action = _action;
  }

  private refresh: () => void = () => {};
  setRefresh(_refresh: () => void) {
    this.refresh = _refresh;
  }

  ngOnInit(): void {
    this.categoriatForm = this.formbuilder.group({
      id: [null],
      descricao: ['', Validators.required],
      idTipoCategoria: [null, Validators.required],
    }) as FormGroup & ICategoria;
  }

  onSaveClick = () => {
    const rawValue = this.categoriatForm.getRawValue();
    const categoria: ICategoria = {
      ...rawValue,
      idTipoCategoria: Number(rawValue.idTipoCategoria),
    };

    try {
      if (this.action === Action.Create) {
        this.categoriaService.postCategoria(categoria).subscribe({
          next: (response: ICategoria) => {
            if (response) {
              this.activeModal.close();
              this.refresh();
              this.modalAlert.open(
                AlertComponent,
                'Categoria cadastrada com Sucesso.',
                AlertType.Success,
              );
            }
          },
          error: (error: Error) => {
            this.modalAlert.open(AlertComponent, error.message, AlertType.Warning);
          },
        });
      } else if (this.action === Action.Edit) {
        this.categoriaService.putCategoria(categoria).subscribe({
          next: (response: unknown) => {
            if (response !== undefined && response !== null) {
              this.activeModal.close();
              this.refresh();
              this.modalAlert.open(
                AlertComponent,
                'Categoria alterada com Sucesso.',
                AlertType.Success,
              );
            }
          },
          error: (error: Error) => {
            this.modalAlert.open(AlertComponent, error.message, AlertType.Warning);
          },
        });
      }
    } catch (error) {
      this.modalAlert.open(AlertComponent, String(error), AlertType.Warning);
    }
  };
}
