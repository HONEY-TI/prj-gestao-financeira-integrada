import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly COOKIE_KEY = '_gi_theme';
  private readonly LEGACY_COOKIE_KEY = 'theme-mode';
  private readonly COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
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
    const saved = this.readThemeCookie();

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
    if (typeof document === 'undefined') {
      return;
    }

    document.cookie = `${this.COOKIE_KEY}=${isDark ? 'dark' : 'light'}; path=/; max-age=${this.COOKIE_MAX_AGE}; SameSite=Lax`;
  }

  private readThemeCookie(): string | null {
    if (typeof document === 'undefined') {
      return null;
    }

    const cookie = document.cookie
      .split('; ')
      .find((entry) => entry.startsWith(`${this.COOKIE_KEY}=`))
      ?? document.cookie
        .split('; ')
        .find((entry) => entry.startsWith(`${this.LEGACY_COOKIE_KEY}=`));

    return cookie ? cookie.substring(this.COOKIE_KEY.length + 1) : null;
  }
}
