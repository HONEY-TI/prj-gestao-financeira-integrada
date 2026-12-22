import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, fakeAsync, flush } from "@angular/core/testing";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { of, throwError } from "rxjs";
import { AcessoComponent } from "./acesso.component";
import { AlertComponent, AlertType } from "../../core/ui";
import { IAcesso } from "../../model";
import { AcessoService } from "../../services";

describe('AcessoComponent', () => {
  let component: AcessoComponent;
  let fixture: ComponentFixture<AcessoComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let acessoService: AcessoService;
  let alert: AlertComponent;
  let componentInternals: {
    createAccountFrom: FormGroup & IAcesso;
    showSenha: boolean;
    eyeIconClass: string;
    showConfirmaSenha: boolean;
    eyeIconClassConfirmaSenha: string;
  };

  beforeEach(() => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule,
        AcessoComponent
      ],
      providers: [
        AcessoService,
        AlertComponent,
        NgbActiveModal,
        { provide: Router, useValue: mockRouter }
      ]
    });

    fixture = TestBed.createComponent(AcessoComponent);
    component = fixture.componentInstance;
    componentInternals = component as unknown as typeof componentInternals;
    acessoService = TestBed.inject(AcessoService);
    alert = TestBed.inject(AlertComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    // Assert
    expect(component).toBeTruthy();
  });

  it('onSaveClick should open a modal with success message', fakeAsync(() => {
    // Arrange
    const controleAcesso: IAcesso = {
      nome: 'Teste Usuário',
      sobreNome: 'Usuário',
      telefone: '(21) 9999-9999',
      email: 'user@example.com',
      senha: '!12345',
      confirmaSenha: '!12345'
    };
    const response = true;

    spyOn(alert, 'open');
    spyOn(acessoService, 'createUsuario').and.returnValue(of(response));

    // Act
    componentInternals.createAccountFrom.patchValue(controleAcesso);
    component.onSaveClick();

    // Assert
    expect(acessoService.createUsuario).toHaveBeenCalledWith(controleAcesso);
    expect(alert.open).toHaveBeenCalledWith(AlertComponent, 'Cadastro realizado com sucesso!', AlertType.Success);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/']);
  }));

  it('should open modal when API returns an error', fakeAsync(() => {
    // Arrange
    const controleAcesso: IAcesso = {
      nome: 'Teste Usuário',
      sobreNome: 'Usuário',
      telefone: '(21) 9999-9999',
      email: 'user@example.com',
      senha: '!12345',
      confirmaSenha: '!12345'
    };

    const errorResponse = { message: "Teste Erro Message From API" };
    spyOn(alert, 'open');
    spyOn(acessoService, 'createUsuario').and.returnValue(throwError(() => errorResponse));

    // Act
    componentInternals.createAccountFrom.patchValue(controleAcesso);
    component.onSaveClick();
    flush();

    // Assert
    expect(alert.open).toHaveBeenCalledWith(AlertComponent, errorResponse as unknown as string, AlertType.Warning);
  }));

  it('should toggle senha visibility', () => {
    // Arrange
    const instance = componentInternals;
    instance.showSenha = false;
    instance.eyeIconClass = 'bi-eye';

    // Act
    component.onToogleSenha();

    // Assert
    expect(instance.showSenha).toBeTrue();
    expect(instance.eyeIconClass).toBe('bi-eye-slash');

    // Act
    component.onToogleSenha();

    // Assert
    expect(instance.showSenha).toBeFalse();
    expect(instance.eyeIconClass).toBe('bi-eye');
  });

  it('should toggle confirma senha visibility', () => {
    // Arrange
    const instance = componentInternals;
    instance.showConfirmaSenha = false;
    instance.eyeIconClassConfirmaSenha = 'bi-eye';

    // Act
    component.onToogleConfirmaSenha();

    // Assert
    expect(instance.showConfirmaSenha).toBeTrue();
    expect(instance.eyeIconClassConfirmaSenha).toBe('bi-eye-slash');

    // Act
    component.onToogleConfirmaSenha();

    // Assert
    expect(instance.showConfirmaSenha).toBeFalse();
    expect(instance.eyeIconClassConfirmaSenha).toBe('bi-eye');
  });

  it('should show validation errors from API', fakeAsync(() => {
    // Arrange
    const controleAcesso: IAcesso = {
      nome: 'Teste Usuário',
      sobreNome: 'Usuário',
      telefone: '(21) 9999-9999',
      email: 'user@example.com',
      senha: '!12345',
      confirmaSenha: '!12345'
    };
    const errorResponse = {
      status: 400,
      errors: { email: ['Email inválido'] }
    };

    spyOn(alert, 'open');
    spyOn(acessoService, 'createUsuario').and.returnValue(throwError(() => errorResponse));

    // Act
    componentInternals.createAccountFrom.patchValue(controleAcesso);
    component.onSaveClick();
    flush();

    // Assert
    expect(alert.open)
      .toHaveBeenCalledWith(AlertComponent, 'Email inválido', AlertType.Warning);
  }));
});
