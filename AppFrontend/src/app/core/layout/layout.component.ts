import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { catchError, of, Subscription } from 'rxjs';
import { AuthService } from '../../services/auth';
import { ImagemPerfilService } from '../../services/imagem-perfil';
import { MenuService } from '../../shared';
import { ThemeService } from '../ui/theme/theme.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  standalone: true,
  imports: [RouterModule, NgbDropdownModule],
})

export class LayoutComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);
  private menuService = inject(MenuService);
  private imagemPerfilService = inject(ImagemPerfilService);
  private themeService = inject(ThemeService);
  private changeDetectorRef = inject(ChangeDetectorRef);

  urlPerfilImage: string = '../../../../assets/perfil_static.png';
  isOffcanvasOpen = false;
  private profileImageGeneration = 0;
  private displayedProfileImage: ArrayBuffer | null = null;
  private profileImageSubscription?: Subscription;

  public ngOnInit(): void {
    this.profileImageSubscription = this.imagemPerfilService.profileImageChanged$.subscribe(
      (response) => this.displayProfileImage(response),
    );
    this.initialize();
  }

  public ngOnDestroy(): void {
    this.profileImageSubscription?.unsubscribe();
    this.setDefaultProfileImage();
  }

  public initialize = (): void => {
    const generation = ++this.profileImageGeneration;
    this.setDefaultProfileImage();
    this.imagemPerfilService
      .getImagemPerfilUsuario()
      .pipe(catchError(() => of(null)))
      .subscribe((response) => {
        if (generation !== this.profileImageGeneration) {
          return;
        }

        this.displayProfileImage(response);
      });
  };

  private displayProfileImage(response: ArrayBuffer | null): void {
    const previousUrl = this.urlPerfilImage;

    if (!response || response.byteLength <= 1) {
      this.setDefaultProfileImage();
    } else if (response !== this.displayedProfileImage) {
      this.setDefaultProfileImage();
      this.displayedProfileImage = response;
      this.urlPerfilImage = URL.createObjectURL(new Blob([response], { type: 'image/png' }));
    }

    if (this.urlPerfilImage !== previousUrl) {
      this.changeDetectorRef.detectChanges();
    }
  }

  private setDefaultProfileImage(): void {
    if (this.urlPerfilImage.startsWith('blob:')) {
      URL.revokeObjectURL(this.urlPerfilImage);
    }

    this.displayedProfileImage = null;
    this.urlPerfilImage = '../../../../assets/perfil_static.png';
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

  public onLogoutClick(): void {
    this.profileImageGeneration++;
    this.setDefaultProfileImage();
    this.authService.logout()?.subscribe();
    void this.router.navigate(['/login']);
  }
}
