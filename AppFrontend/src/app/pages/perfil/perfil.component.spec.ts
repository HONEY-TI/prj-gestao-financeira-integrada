import { HttpClientTestingModule } from "@angular/common/http/testing";
import { ComponentFixture, TestBed, fakeAsync, flush } from "@angular/core/testing";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { BarraFerramentaModule } from '../../core/ui/barra-ferramenta-component/barra-ferramenta.component.module';
import { LayoutComponent } from '../../core/layout/layout.component';
import { NgxMaskDirective, NgxMaskPipe } from 'ngx-mask';
import { PerfilComponent } from "./perfil.component";
import { MenuService, UsuarioService } from "../../services";
import { AlertComponent, AlertType } from "../../core/ui";
import { IUsuario } from "../../model";
import { of, throwError } from "rxjs";

describe('Unit Test PerfilComponent', () => {
  let component: PerfilComponent;
  let fixture: ComponentFixture<PerfilComponent>;
  let usuarioService: UsuarioService;

  beforeEach(() => {
      TestBed.configureTestingModule({
      imports: [CommonModule, FormsModule, ReactiveFormsModule, MatFormFieldModule,
        MatInputModule, MatIconModule, BarraFerramentaModule, LayoutComponent,
        NgxMaskDirective, NgxMaskPipe, HttpClientTestingModule],
      providers: [MenuService, AlertComponent, NgbActiveModal, UsuarioService ]
    });
    fixture = TestBed.createComponent(PerfilComponent);
    component = fixture.componentInstance;
    usuarioService = TestBed.inject(UsuarioService);
    component.prefilFrom = component.formbuilder.group({
      id: 0, email: '', nome: '', sobreNome: '', telefone: ''
    }) as unknown;
    // Os testes chamam os métodos diretamente; evitar chamada HTTP real no fixture.
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('should initialize and fill perilForm', fakeAsync(() => {
    // Arrange
    const mockUsuario: IUsuario = {
      id : 99,
      email: 'user@example.com',
      nome: 'Teste Usuário',
      sobreNome: 'Teste',
      telefone: '(21) 9999-9999'
    };
        
    const spyOnGetUsuario = spyOn(usuarioService, 'getUsuario').and.returnValue(of(mockUsuario));

    // Act
    component.initialize();
    flush();

    // Assert
    expect(spyOnGetUsuario).toHaveBeenCalled();
    expect(component.prefilFrom.value.id).toEqual(mockUsuario.id);
    expect(component.prefilFrom.value.email).toEqual(mockUsuario.email);
    expect(component.prefilFrom.value.nome).toEqual(mockUsuario.nome);
    expect(component.prefilFrom.value.sobreNome).toEqual(mockUsuario.sobreNome);
    expect(component.prefilFrom.value.telefone).toEqual(mockUsuario.telefone);
  }));

  it('should throw error when try to initialize', () => {
    // Arrange
    const errorMessage = 'Fake Error Message Perfil Usuário';
    const spyOnGetUsuario = spyOn(usuarioService, 'getUsuario').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.initialize();

    // Assert
    expect(spyOnGetUsuario).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });

  it('should modify data when onSaveClick and show successfully message', fakeAsync(() => {
    // Arrange
    const mockUsuario: IUsuario = {
      id : 22,
      email: 'user@example.com',
      nome: 'Teste Usuário',
      sobreNome: 'Teste',
      telefone: '(21) 9999-9999'
    };
    const spyOnGetUsuario = spyOn(usuarioService, 'getUsuario').and.returnValue(of(mockUsuario));
    const editedData = {
      id : 22,
      email: 'user@example.com',
      nome: 'Teste Alteração Nome Usuario',
      sobreNome: 'Teste',
      telefone: '(21) 9999-9999'
    };
    const spyOnPutUsuario = spyOn(usuarioService, 'putUsuario').and.returnValue(of(editedData));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.ngOnInit();
    flush();
    component.prefilFrom.patchValue(editedData);
    component.onSaveClick();
    flush();

    // Assert
    expect(spyOnGetUsuario).toHaveBeenCalled();
    expect(spyOnPutUsuario).toHaveBeenCalled();
    expect(spyOnPutUsuario).toHaveBeenCalledOnceWith(editedData);
    expect(component.prefilFrom.value.id).toEqual(editedData.id);
    expect(mockUsuario.id).toEqual(editedData.id);
    expect(component.prefilFrom.value.email).toEqual(editedData.email);
    expect(component.prefilFrom.value.nome).toEqual(editedData.nome);
    expect(mockUsuario.nome).not.toEqual(editedData.nome);
    expect(component.prefilFrom.value.sobreNome).toEqual(editedData.sobreNome);
    expect(component.prefilFrom.value.telefone).toEqual(editedData.telefone);
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, 'Dados atualizados com Sucesso.', AlertType.Success);
  }));

  it('should throw error when try to modify data onSaveClick', () => {
    // Arrange
    const errorMessage = 'Fake Error Message onSaveClick Perfil Usuário';
    const spyOnPutUsuario = spyOn(usuarioService, 'putUsuario').and.returnValue(throwError(errorMessage));
    const alertOpenSpy = spyOn(TestBed.inject(AlertComponent), 'open');

    // Act
    component.onSaveClick();

    // Assert
    expect(spyOnPutUsuario).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalled();
    expect(alertOpenSpy).toHaveBeenCalledWith(AlertComponent, errorMessage, AlertType.Warning);
  });
});
