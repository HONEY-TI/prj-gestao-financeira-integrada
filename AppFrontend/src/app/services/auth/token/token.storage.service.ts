import { Injectable, inject } from "@angular/core";
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })

export class TokenStorageService {
  private readonly ACCESS_TOKEN_KEY = '@access-token';
  private readonly REFRESH_TOKEN_COOKIE_NAME = '_gi_refresh_token';
  private readonly PREVIOUS_REFRESH_TOKEN_COOKIE_NAME = 'refresh-token';
  private readonly LEGACY_REFRESH_TOKEN_COOKIE_NAME = '@refresh-token';
  private readonly REFRESH_TOKEN_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
  private router: Router = inject(Router);

  signOut(): void {
    this.clear();
    this.router.navigate(['/login']);
  }

  saveAccessToken(token: string): void {
    localStorage.setItem(this.ACCESS_TOKEN_KEY, token);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  saveRefreshToken(token: string): void {
    if (typeof document === 'undefined') {
      return;
    }

    document.cookie = `${this.REFRESH_TOKEN_COOKIE_NAME}=${encodeURIComponent(token)}; path=/; max-age=${this.REFRESH_TOKEN_COOKIE_MAX_AGE}; SameSite=Lax`;
  }

  getRefreshToken(): string | null {
    if (typeof document === 'undefined') {
      return null;
    }

    const cookie = document.cookie
      .split('; ')
      .find((entry) => entry.startsWith(`${this.REFRESH_TOKEN_COOKIE_NAME}=`))
      ?? document.cookie
        .split('; ')
        .find((entry) => entry.startsWith(`${encodeURIComponent(this.LEGACY_REFRESH_TOKEN_COOKIE_NAME)}=`));

    if (!cookie) {
      return null;
    }

    const separatorIndex = cookie.indexOf('=');
    return decodeURIComponent(cookie.substring(separatorIndex + 1));
  }

  public clear(): void {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    if (typeof document !== 'undefined') {
      document.cookie = `${this.REFRESH_TOKEN_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
      document.cookie = `${this.PREVIOUS_REFRESH_TOKEN_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
      document.cookie = `${encodeURIComponent(this.LEGACY_REFRESH_TOKEN_COOKIE_NAME)}=; path=/; max-age=0; SameSite=Lax`;
    }
  }

  public pageNotFound(): void {
    this.clear();
    this.router.navigate(['/pagenotfound']);
  }
}

