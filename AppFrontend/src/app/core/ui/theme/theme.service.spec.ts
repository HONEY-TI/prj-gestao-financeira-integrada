import { TestBed } from '@angular/core/testing';

import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.clear();
    document.body.classList.remove('dark-mode', 'light-mode');
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    localStorage.clear();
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
    expect(localStorage.getItem('theme-mode')).toBe('light');
  });

  it('should apply dark mode when toggled from default', () => {
    service.toggle();

    expect(service.isDarkMode()).toBeTrue();
    expect(document.body.classList.contains('dark-mode')).toBeTrue();
    expect(document.body.classList.contains('light-mode')).toBeFalse();
    expect(localStorage.getItem('theme-mode')).toBe('dark');
  });
});
