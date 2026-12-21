import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PageNotFoundComponent } from '../core/page-not-found';
import { AcessoComponent } from '../pages/acesso/acesso.component';
import { PrivacyComponent } from '../core/privacy/privacy.component';
import { AuthGuard } from '../../../src/provider/auth.guard';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';
import { CategoriasComponent } from '../pages/categorias/categorias.component';
import { DespesasComponent } from '../pages/despesas/despesas.component';
import { ReceitasComponent } from '../pages/receitas/receitas.component';
import { LancamentosComponent } from '../pages/lancamentos/lancamentos.component';
import { PerfilComponent } from '../pages/perfil/perfil.component';
import { ConfiguracoesComponent } from '../pages/configuracoes/configuracoes.component';
import { LoginComponent } from '../pages/login/login.component';

const routes: Routes = [
  { path: '', canActivate: [AuthGuard], component: DashboardComponent, pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: "register", component: AcessoComponent },
  { path: 'home', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', canActivate: [AuthGuard], component: DashboardComponent },
  { path: 'categoria', canActivate: [AuthGuard], component: CategoriasComponent },
  { path: 'despesa', canActivate: [AuthGuard], component: DespesasComponent },
  { path: 'receita', canActivate: [AuthGuard], component: ReceitasComponent },
  { path: 'lancamento', canActivate: [AuthGuard], component: LancamentosComponent },
  { path: 'perfil', canActivate: [AuthGuard], component: PerfilComponent },
  { path: 'configuracoes', canActivate: [AuthGuard], component: ConfiguracoesComponent },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'pagenotfound', title: 'Página não encontrada', component: PageNotFoundComponent },
  { path: 'blocked', title: 'Página não encontrada', component: PageNotFoundComponent },
  { path: '**', title: 'Página não encontrada', component: PageNotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
