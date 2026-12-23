import { ComponentFixture, TestBed, fakeAsync, flush } from '@angular/core/testing';
import { NgZone } from '@angular/core';
import { LayoutComponent } from './layout.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { BehaviorSubject, NEVER, of, throwError } from 'rxjs';
import { AuthService } from '../../services/auth';
import { ImagemPerfilService } from '../../services/imagem-perfil';
import { MenuService } from '../../shared';


describe('LayoutComponent Unit Test', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;
  let mockAuthService: jasmine.SpyObj<AuthService>;
  let mockImagemPerfilService: jasmine.SpyObj<ImagemPerfilService>;
  let profileImageChanges: BehaviorSubject<ArrayBuffer | null>;
  let menuService: MenuService;
  let router: Router;

  beforeEach(() => {
    mockAuthService = jasmine.createSpyObj('AuthService', ['logout']);
    mockAuthService.logout.and.returnValue(of(undefined));
    mockImagemPerfilService = jasmine.createSpyObj('ImagemPerfilService', ['getImagemPerfilUsuario']);
    mockImagemPerfilService.getImagemPerfilUsuario.and.returnValue(of(new ArrayBuffer(8)));
    profileImageChanges = new BehaviorSubject<ArrayBuffer | null>(null);
    Object.defineProperty(mockImagemPerfilService, 'profileImageChanged$', {
      value: profileImageChanges.asObservable(),
    });

    TestBed.configureTestingModule({
      declarations: [],
      imports: [CommonModule, RouterTestingModule, LayoutComponent],
      providers: [
        MenuService,
        { provide: AuthService, useValue: mockAuthService },
        { provide: ImagemPerfilService, useValue: mockImagemPerfilService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
    menuService = TestBed.inject(MenuService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call initialize on ngOnInit', () => {
    const spyInitialize = spyOn(component, 'initialize');
    component.ngOnInit();
    expect(spyInitialize).toHaveBeenCalled();
  });

  it('should set profile image from service', fakeAsync(() => {
    component.initialize();
    flush();
    expect(mockImagemPerfilService.getImagemPerfilUsuario).toHaveBeenCalled();
    expect(component.urlPerfilImage).toContain('blob:');
  }));

  it('should update the profile image when authentication loads it after layout initialization', () => {
    profileImageChanges.next(new ArrayBuffer(8));

    expect(component.urlPerfilImage).toContain('blob:');
  });

  it('should render profile image changes emitted outside Angular', fakeAsync(() => {
    TestBed.inject(NgZone).runOutsideAngular(() => {
      profileImageChanges.next(new ArrayBuffer(8));
    });
    flush();

    const avatar = (fixture.nativeElement as HTMLElement).querySelector<HTMLImageElement>(
      '#profileDropdown img[alt="Perfil"]',
    );
    expect(avatar?.getAttribute('src')).toContain('blob:');
  }));

  it('should keep the default profile image when the service has no image', fakeAsync(() => {
    mockImagemPerfilService.getImagemPerfilUsuario.and.returnValue(of(null));
    component.initialize();
    flush();
    expect(component.urlPerfilImage).toBe('../../../../assets/perfil_static.png');
  }));

  it('should keep the default profile image when loading fails', fakeAsync(() => {
    mockImagemPerfilService.getImagemPerfilUsuario.and.returnValue(throwError(() => new Error('failed')));
    component.initialize();
    flush();
    expect(component.urlPerfilImage).toBe('../../../../assets/perfil_static.png');
  }));

  it('should call menuService.setMenuSelecionado with correct menu numbers', () => {
    spyOn(menuService, 'setMenuSelecionado');

    for (let menu = 1; menu <= 7; menu++) {
      component.selectMenu(menu);
      expect(menuService.setMenuSelecionado).toHaveBeenCalledWith(menu);
    }
  });

  it('should call authService.logout and navigate to login on logout', () => {
    spyOn(router, 'navigate');
    component.onLogoutClick();
    expect(mockAuthService.logout).toHaveBeenCalled();
    expect(component.urlPerfilImage).toBe('../../../../assets/perfil_static.png');
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should navigate to login without waiting for server revocation', () => {
    mockAuthService.logout.and.returnValue(NEVER);
    spyOn(router, 'navigate');

    component.onLogoutClick();

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
