import { Component, OnInit } from "@angular/core";
import { Router, RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from "../../services/auth";
import { ImagemPerfilService } from "../../services/imagem-perfil";
import { MenuService } from "../../shared";
import { ThemeService } from "../ui/theme/theme.service";


@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, NgbDropdownModule]
})

export class LayoutComponent implements OnInit {
  urlPerfilImage: string = '../../../../assets/perfil_static.png';
  isOffcanvasOpen = false;
  constructor(
    private authService: AuthService,
    private router: Router,
    public menuService: MenuService,
    private imagemPerfilService: ImagemPerfilService,
    private themeService: ThemeService) { }

  public initialize = (): void => {
    this.imagemPerfilService.getImagemPerfilUsuario()
      .subscribe({
        next: (response: ArrayBuffer) => {
          if (response && response.byteLength > 0 && response.byteLength > 1) {
            const blob = new Blob([response], { type: 'image/png' });
            this.urlPerfilImage = URL.createObjectURL(blob);
          } else {
            this.urlPerfilImage = '../../../../assets/perfil_static.png';
          }
        },
        error: () => {
          this.urlPerfilImage = '../../../../assets/perfil_static.png';
        }
      });
  }
  
  public selectMenu(menu: number) {
    this.menuService.setMenuSelecionado(menu);
    this.closeOffcanvas();
  }

  public toggleOffcanvas(): void {
    this.isOffcanvasOpen = !this.isOffcanvasOpen;
  }

  public closeOffcanvas(): void {
    this.isOffcanvasOpen = false;
  }

  public isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }

  public toggleTheme(): void {
    this.themeService.toggle();
  }

  public onLogoutClick() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  public ngOnInit(): void {
    this.initialize();
  }
}
