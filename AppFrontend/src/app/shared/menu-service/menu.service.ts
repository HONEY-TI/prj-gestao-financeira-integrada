import { Injectable, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { CategoriaStrategy, ConfiguracoesStrategy, DespesaStrategy, HomeStrategy, InvalidStrategy, LancamentoStrategy, MenuStrategy, PerfilStrategy, ReceitaStrategy } from "./menu-strategy";
import { DashboardStrategy } from "./menu-strategy/dashboard/dashboard.strategy";

@Injectable({
  providedIn: 'root',
})

export class MenuService implements OnInit {
  menuSelecionado: number = 0;
  menu: string = '';
  private strategies: Map<number, MenuStrategy>;
  private invalidStrategy = new InvalidStrategy('/dashboard');

  constructor(private router: Router) {
    this.strategies = new Map<number, MenuStrategy>([
      [0, new HomeStrategy('/home')],
      [1, new DashboardStrategy('/dashboard')],
      [2, new CategoriaStrategy('/categoria')],
      [3, new DespesaStrategy('/despesa')],
      [4, new ReceitaStrategy('/receita')],
      [5, new LancamentoStrategy('/lancamento')],
      [6, new PerfilStrategy('/perfil')],
      [7, new ConfiguracoesStrategy('/configuracoes')]
    ] as Iterable<readonly [number, MenuStrategy]>);
  }

  ngOnInit(): void {

        this.strategies = new Map<number, MenuStrategy>([
      [0, new HomeStrategy('/home')],
      [1, new DashboardStrategy('/dashboard')],
      [2, new CategoriaStrategy('/categoria')],
      [3, new DespesaStrategy('/despesa')],
      [4, new ReceitaStrategy('/receita')],
      [5, new LancamentoStrategy('/lancamento')],
      [6, new PerfilStrategy('/perfil')],
      [7, new ConfiguracoesStrategy('/configuracoes')]
    ] as Iterable<readonly [number, MenuStrategy]>);
  }

  setMenuSelecionado(menu: number, navigate = true): void {
    const strategy = this.strategies.get(menu);

    if (strategy) {
      this.menuSelecionado = menu;

      // Os componentes também atualizam o item selecionado no ciclo de vida.
      // Evite navegar novamente quando a rota já foi ativada pelo clique.
      if (navigate && this.router.url !== strategy.url) {
        this.router.navigate([strategy.url]);
      }
    }
  }
}
