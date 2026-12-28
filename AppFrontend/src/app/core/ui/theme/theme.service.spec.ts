import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { TokenStorageService } from '../../../services/auth/token/token.storage.service';
import { UsuarioService } from '../../../services/usuarios/usuario.service';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  let tokenStorage: jasmine.SpyObj<TokenStorageService>;
  let usuarioService: jasmine.SpyObj<UsuarioService>;

  beforeEach(() => {
    document.cookie = '_gi_theme=; path=/; max-age=0';
    document.cookie = 'theme-mode=; path=/; max-age=0';
    document.body.classList.remove('dark-mode', 'light-mode');

    tokenStorage = jasmine.createSpyObj('TokenStorageService', ['getAccessToken']);
    tokenStorage.getAccessToken.and.returnValue(null);
    usuarioService = jasmine.createSpyObj('UsuarioService', ['getThemePreference', 'setThemePreference']);
    usuarioService.getThemePreference.and.returnValue(of({ theme: 'light' }));
    usuarioService.setThemePreference.and.returnValue(of(undefined));

    TestBed.configureTestingModule({
      providers: [
        { provide: TokenStorageService, useValue: tokenStorage },
        { provide: UsuarioService, useValue: usuarioService },
      ],
    });
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    document.cookie = '_gi_theme=; path=/; max-age=0';
    document.cookie = 'theme-mode=; path=/; max-age=0';
    document.body.classList.remove('dark-mode', 'light-mode');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have isDarkMode signal', () => {
    expect(service.isDarkMode).toBeTruthy();
  });

  it('should toggle theme', () => {
    const initialValue = service.isDarkMode();
    service.toggle();
    expect(service.isDarkMode()).toBe(!initialValue);
  });

  it('should toggle twice return to original', () => {
    const initialValue = service.isDarkMode();
    service.toggle();
    service.toggle();
    expect(service.isDarkMode()).toBe(initialValue);
  });

  it('should apply light mode by default', () => {
    expect(service.isDarkMode()).toBeFalse();
    expect(document.body.classList.contains('light-mode')).toBeTrue();
    expect(document.body.classList.contains('dark-mode')).toBeFalse();
    expect(document.cookie).toContain('_gi_theme=light');
  });

  it('should apply dark mode when toggled from default', () => {
    service.toggle();

    expect(service.isDarkMode()).toBeTrue();
    expect(document.body.classList.contains('dark-mode')).toBeTrue();
    expect(document.body.classList.contains('light-mode')).toBeFalse();
    expect(document.cookie).toContain('_gi_theme=dark');
  });

  it('should load the account theme when authenticated', () => {
    TestBed.resetTestingModule();
    tokenStorage.getAccessToken.and.returnValue('access-token');
    usuarioService.getThemePreference.and.returnValue(of({ theme: 'dark' }));

    TestBed.configureTestingModule({
      providers: [
        { provide: TokenStorageService, useValue: tokenStorage },
        { provide: UsuarioService, useValue: usuarioService },
      ],
    });
    service = TestBed.inject(ThemeService);
    service.refreshAccountTheme();

    expect(service.isDarkMode()).toBeTrue();
    expect(document.body.classList.contains('dark-mode')).toBeTrue();
    expect(document.cookie).toContain('_gi_theme=dark');
  });

  it('should sync theme changes with the account', () => {
    tokenStorage.getAccessToken.and.returnValue('access-token');

    service.toggle();

    expect(usuarioService.setThemePreference).toHaveBeenCalledWith('dark');
  });
});
