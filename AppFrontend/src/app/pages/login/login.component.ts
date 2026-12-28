import { Component, OnInit, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AlertComponent, AlertType } from '../../core/ui';
import { ILogin, IAuth } from '../../model';
import { AcessoService } from '../../services/acesso';
import { AuthService, AuthGoogleService } from '../../services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false,
})

export class LoginComponent implements OnInit {
  private formbuilder = inject(FormBuilder);
  private eyeIconClassSenha: string = 'bi-eye';
  private showSenha = false;

  router = inject(Router);
  acessoService = inject(AcessoService);
  authProviderService = inject(AuthService);
  authProviderGoogleService = inject(AuthGoogleService);
  modalALert = inject(AlertComponent);

  loginForm!: FormGroup;
  showPassword = false;
  eyeIconClass: string = 'bi-eye';

  public ngOnInit(): void {
    this.loginForm = this.formbuilder.group({
      email: ['user@example.com', [Validators.required, Validators.email]],
      senha: ['toor', [Validators.required, Validators.nullValidator]],
    }) as FormGroup;
  }

  public onLoginClick(): void {
    const login: ILogin = this.loginForm.getRawValue();
    this.prepareForNewLogin(() => this.authenticate(this.acessoService.signIn(login)));
  }

  public onGoogleLoginClick(): void {
    this.prepareForNewLogin(() =>
      this.authenticate(this.authProviderGoogleService.handleGoogleLogin()),
    );
  }

  private authenticate(request$: Observable<IAuth>): void {
    request$.subscribe({
      next: (auth: IAuth) => {
        if (!auth.authenticated) {
          this.showWarning('Não foi possível autenticar');
          return;
        }
        this.authProviderService.login(auth);
        this.navigateAfterSuccessfulLogin();
      },
      error: (error) => this.showWarning(this.getErrorMessage(error)),
    });
  }

  private getErrorMessage(error: any): string {
    if (typeof error === 'string') return error;
    if (typeof error?.error === 'string') return error.error;
    return 'Erro inesperado, tente novamente';
  }

  private showWarning(message: string): void {
    this.modalALert.open(AlertComponent, message, AlertType.Warning);
  }

  private prepareForNewLogin(action: () => void): void {
    const logout$ = this.authProviderService.logout?.();

    if (!logout$) {
      action();
      return;
    }

    logout$.subscribe({
      next: action,
      error: action,
    });
  }

  private navigateAfterSuccessfulLogin(): void {
    this.router.navigate(['/dashboard']);
  }

  public onTooglePassword(): void {
    this.showPassword = !this.showPassword;
    this.eyeIconClass = this.eyeIconClass === 'bi-eye' ? 'bi-eye-slash' : 'bi-eye';
  }
}
