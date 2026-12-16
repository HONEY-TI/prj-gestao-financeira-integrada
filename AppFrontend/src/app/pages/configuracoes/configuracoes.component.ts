import { Component, inject } from '@angular/core';
import { MenuService } from '../../shared';

@Component({
  selector: 'app-configuracoes',
  templateUrl: './configuracoes.component.html',
  styleUrls: ['./configuracoes.component.scss'],
  standalone: false,
})
export class ConfiguracoesComponent {
  private menuService = inject(MenuService);

  constructor() {
    this.menuService.setMenuSelecionado(7);
  }

}
