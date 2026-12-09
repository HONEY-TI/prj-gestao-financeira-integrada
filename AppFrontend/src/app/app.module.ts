import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';
import { APP_INITIALIZER, NgModule, provideZoneChangeDetection } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal, NgbDropdownModule, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './routes/app.routing.module';
import { AcessoComponent } from './pages/acesso/acesso.component';
import { AuthServiceBase } from './services/auth/auth.abstract.service';
import { CookieConsentComponent, LayoutModule } from './core';
import { AlertComponent, ModalFormComponent, ModalConfirmComponent } from './core/ui';
import { AlertModule } from './core/ui/alert-component/alert.component.module';
import { AcessoService } from './services/acesso';
import { AuthService } from './services/auth';
import { MenuService, CustomInterceptor } from './shared';
import { BrowserModule } from '@angular/platform-browser';
import { BarraFerramentaModule } from './core/ui/barra-ferramenta-component/barra-ferramenta.component.module';
import { DataTableModule } from './core/ui/data-table/data-table.component.module';
import { CategoriasModule } from './pages/categorias/categorias.module';
import { LoginModule } from './pages/login/login.module';
import { ReceitasModule } from './pages/receitas/receitas.module';
import { ConfiguracoesModule } from './pages/configuracoes';
import { DespesasModule } from './pages/despesas';
import { DashboardModule } from './pages/dashboard';
import { LancamentosModule } from './pages/lancamentos';
import { PerfilModule } from './pages/perfil';
import { loadingInterceptor, LoadingModule } from './core/ui/loading-component';

export function initializeAuth(authService: AuthServiceBase) {
  return () => authService.autoLogin();
}

@NgModule({
  declarations: [AppComponent],
  bootstrap: [AppComponent],
  imports: [BrowserModule, AppRoutingModule, CommonModule, ReactiveFormsModule, AlertModule, LayoutModule, BarraFerramentaModule, DataTableModule,
    AcessoComponent, CategoriasModule, ConfiguracoesModule, DashboardModule, DespesasModule, LancamentosModule, LoginModule,
    PerfilModule, ReceitasModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatNativeDateModule, NgbDropdownModule, NgbModalModule,
    NgxMaskDirective, NgxMaskPipe, CookieConsentComponent, LoadingModule],
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    AuthService, { provide: AuthServiceBase, useExisting: AuthService }, AcessoService, MenuService, AlertComponent, ModalFormComponent, ModalConfirmComponent, NgbActiveModal,

    {
      provide: APP_INITIALIZER,
      useFactory: initializeAuth,
      deps: [AuthService],
      multi: true
    },
    { provide: HTTP_INTERCEPTORS, useClass: CustomInterceptor, multi: true, },
    provideNgxMask(), provideHttpClient(withInterceptorsFromDi()),
    { provide: LocationStrategy, useClass: PathLocationStrategy },
    provideHttpClient(withInterceptors([loadingInterceptor]))
  ],
})

export class AppModule { }
