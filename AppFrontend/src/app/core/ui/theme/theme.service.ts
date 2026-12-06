import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly STORAGE_KEY = 'theme-mode';
  private readonly DARK_CLASS = 'dark-mode';
  private readonly LIGHT_CLASS = 'light-mode';
  private _isDarkMode = signal<boolean>(false);

  readonly isDarkMode = this._isDarkMode.asReadonly();

  constructor() {
    this.loadTheme();
  }

  toggle(): void {
    const newValue = !this._isDarkMode();
    this._isDarkMode.set(newValue);
    this.applyTheme(newValue);
    this.saveTheme(newValue);
  }

  private loadTheme(): void {
    let saved: string | null = null;

    try {
      if (typeof localStorage !== 'undefined') {
        saved = localStorage.getItem(this.STORAGE_KEY);
      }
    } catch {
      saved = null;
    }

    const isDark = saved ? saved === 'dark' : false;

    this._isDarkMode.set(isDark);
    this.applyTheme(isDark);

    if (!saved) {
      this.saveTheme(isDark);
    }
  }

  private applyTheme(isDark: boolean): void {
    if (typeof document === 'undefined') {
      return;
    }

    document.body.classList.remove(this.DARK_CLASS, this.LIGHT_CLASS);

    if (isDark) {
      document.body.classList.add(this.DARK_CLASS);
      return;
    }

    document.body.classList.add(this.LIGHT_CLASS);
  }

  private saveTheme(isDark: boolean): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.STORAGE_KEY, isDark ? 'dark' : 'light');
      }
    } catch {
      // TODO: Fazer Review Ignora indisponibilidade de storage em SSR/runtime restrito.
    }
  }
}
