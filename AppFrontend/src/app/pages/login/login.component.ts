import { Component, OnInit, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { map, catchError, of } from 'rxjs';
import { AlertComponent, AlertType } from '../../core/ui';
import { ILogin, IAuth } from '../../model';
import { AcessoService } from '../../services/acesso';
import { AuthService, AuthGoogleService } from '../../services/auth';
import { ImagemPerfilService } from '../../services/imagem-perfil';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false,
})
export class LoginComponent implements OnInit {
  private formbuilder = inject(FormBuilder);
  router = inject(Router);
  acessoService = inject(AcessoService);
  authProviderService = inject(AuthService);
  authProviderGoogleService = inject(AuthGoogleService);
  imagemPerfilService = inject(ImagemPerfilService);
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

    this.prepareForNewLogin(() => this.authenticateWithCredentials(login));
  }

  private authenticateWithCredentials(login: ILogin): void {

    this.acessoService
      .signIn(login)
      .pipe(
        map((response: IAuth) => {
          if (response.authenticated) {
            return { success: true, response: response };
          } else {
            return { success: false, error: response };
          }
        }),
        catchError((error) => {
          const errorMsg =
            error && typeof error.error === 'string'
              ? error.error
              : 'Erro inesperado, tente novamente';
          return of({ success: false, error: errorMsg });
        }),
      )
      .subscribe((result: { success: boolean; response?: IAuth; error?: unknown }) => {
        if (result.success) {
          this.authProviderService.login(result.response!);
          this.preloadProfileImageAndNavigate();
        } else {
            this.modalALert.open(AlertComponent, String(result.error), AlertType.Warning);
        }
      });
  }

  public onGoogleLoginClick(): void {
    this.prepareForNewLogin(() => {
      this.authProviderGoogleService.handleGoogleLogin().subscribe({
        next: (auth: IAuth) => {
          if (auth.authenticated) this.preloadProfileImageAndNavigate();
        },
        error: (errorMessage: string) => {
          this.modalALert.open(AlertComponent, errorMessage, AlertType.Warning);
        },
      });
    });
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

  private preloadProfileImageAndNavigate(): void {
    this.imagemPerfilService.getImagemPerfilUsuario().subscribe();
    this.router.navigate(['/dashboard']);
  }

  public onTooglePassword(): void {
    this.showPassword = !this.showPassword;
    this.eyeIconClass = this.eyeIconClass === 'bi-eye' ? 'bi-eye-slash' : 'bi-eye';
  }
}
