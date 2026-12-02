import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PageNotFoundComponent } from '../core/page-not-found';
import { AcessoComponent } from '../pages/acesso/acesso.component';
import { PrivacyComponent } from '../core/privacy/privacy.component';
import { AuthGuard } from '../../../src/provider/auth.guard';
import { DashboardComponent } from '../pages/dashboard/dashboard.component';

const routes: Routes = [
  { path: '', loadChildren: () => import('../pages/login/login.module').then(m => m.LoginModule), pathMatch: 'full' },
  { path: "register", component: AcessoComponent},
  { path: 'dashboard', canActivate: [AuthGuard], component: DashboardComponent  },
{ path: 'categoria', canActivate: [AuthGuard], loadChildren: () => import('../pages/categorias/categorias.module').then(m => m.CategoriasModule), },
  { path: 'despesa', canActivate: [AuthGuard], loadChildren: () => import('../pages/despesas/despesas.module').then(m => m.DespesasModule), },
  { path: 'receita', canActivate: [AuthGuard], loadChildren: () => import('../pages/receitas/receitas.module').then(m => m.ReceitasModule), },
  { path: 'lancamento', canActivate: [AuthGuard], loadChildren: () => import('../pages/lancamentos/lancamentos.module').then(m => m.LancamentosModule),},
  { path: 'perfil', canActivate: [AuthGuard], loadChildren: () => import('../pages/perfil/perfil.module').then(m => m.PerfilModule), },
  { path: 'configuracoes', canActivate: [AuthGuard], loadChildren: () => import('../pages/configuracoes/configuracoes.module').then(m => m.ConfiguracoesModule),},
    { path: 'privacy', component: PrivacyComponent },
  { path: '**', component: PageNotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
