import { Injectable, inject } from "@angular/core";
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })

export class TokenStorageService {
  private readonly ACCESS_TOKEN_KEY = '@access-token';
  private readonly REFRESH_TOKEN_KEY = '@refresh-token';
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
    sessionStorage.setItem(this.REFRESH_TOKEN_KEY, token);
  }

  getRefreshToken(): string | null {
    return sessionStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  public clear(): void {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    sessionStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  public pageNotFound(): void {
    this.clear();
    this.router.navigate(['/pagenotfound']);
  }
}

