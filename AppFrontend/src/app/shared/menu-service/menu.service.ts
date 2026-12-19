import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  DashboardStrategy,
  CategoriaStrategy,
  ConfiguracoesStrategy,
  DespesaStrategy,
  HomeStrategy,
  InvalidStrategy,
  LancamentoStrategy,
  MenuStrategy,
  PerfilStrategy,
  ReceitaStrategy,
} from './menu-strategy';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private router = inject(Router);

  menuSelecionado: number = 0;
  menu: string = '';
  private strategies: Map<number, MenuStrategy>;
  private invalidStrategy = new InvalidStrategy('/dashboard');

  constructor() {
    this.strategies = new Map([
      [0, new HomeStrategy('/home')],
      [1, new DashboardStrategy('/dashboard')],
      [2, new CategoriaStrategy('/categoria')],
      [3, new DespesaStrategy('/despesa')],
      [4, new ReceitaStrategy('/receita')],
      [5, new LancamentoStrategy('/lancamento')],
      [6, new PerfilStrategy('/perfil')],
      [7, new ConfiguracoesStrategy('/configuracoes')],
    ]);
  }

  setMenuSelecionado(menu: number, navigate = true): void {
    const strategy = this.strategies.get(menu) ?? this.invalidStrategy;
    const namedStrategy = strategy as MenuStrategy & { setMenuName(): string };

    if (strategy) {
      this.menu = namedStrategy.setMenuName();
      this.menuSelecionado = menu;
      if (navigate) {
        strategy.navigate();
      }
    }
  }
}
